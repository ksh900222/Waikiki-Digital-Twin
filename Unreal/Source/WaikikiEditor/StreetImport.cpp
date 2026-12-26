#include "StreetImport.h"
#include "AssetRegistry/AssetRegistryModule.h"
#include "Engine/StaticMesh.h"
#include "Materials/MaterialInterface.h"
#include "MeshDescription.h"
#include "Misc/FileHelper.h"
#include "Misc/PackageName.h"
#include "Modules/ModuleManager.h"
#include "StaticMeshAttributes.h"
#include "UObject/Package.h"

IMPLEMENT_MODULE(FDefaultModuleImpl, WaikikiEditor)

// Preserve the measured positions, split hard normals, UV seams and linear
// colours without the axis and scale heuristics of FBX interchange.
UStaticMesh *UStreetImport::ImportBlock(const FString &Filename, const FString &PackagePath,
                                        UMaterialInterface *Surface)
{
    TArray<uint8> Bytes;
    if (!Surface || !PackagePath.StartsWith(TEXT("/Game/Walk/")) ||
        !FFileHelper::LoadFileToArray(Bytes, *Filename) || Bytes.Num() < 12 ||
        FMemory::Memcmp(Bytes.GetData(), "WK01", 4) != 0)
        return nullptr;
    uint32 Counts[2];
    FMemory::Memcpy(Counts, Bytes.GetData() + 4, 8);
    const uint32 N = Counts[0], T = Counts[1];
    if (!N || !T || Bytes.Num() != 12LL + 44LL * N + 12LL * T)
        return nullptr;
    const float *Values = reinterpret_cast<const float *>(Bytes.GetData() + 12);
    const uint32 *Indices = reinterpret_cast<const uint32 *>(Bytes.GetData() + 12 + 44 * N);
    FMeshDescription Desc;
    FStaticMeshAttributes Attr(Desc);
    Attr.Register();
    auto Positions = Attr.GetVertexPositions();
    auto Normals = Attr.GetVertexInstanceNormals();
    auto Colors = Attr.GetVertexInstanceColors();
    auto UVs = Attr.GetVertexInstanceUVs();
    UVs.SetNumChannels(1);
    Desc.ReserveNewVertices(N);
    Desc.ReserveNewVertexInstances(3 * T);
    Desc.ReserveNewTriangles(T);
    TArray<FVertexID> IDs;
    IDs.Reserve(N);
    for (uint32 I = 0; I < N; I++)
    {
        const float *P = Values + 11 * I;
        const FVertexID Id = Desc.CreateVertex();
        Positions[Id] = FVector3f(P[0], P[1], P[2]);
        IDs.Add(Id);
    }
    const FPolygonGroupID Group = Desc.CreatePolygonGroup();
    const FName Slot(TEXT("Finish"));
    Attr.GetPolygonGroupMaterialSlotNames()[Group] = Slot;
    TArray<FVertexInstanceID> Corners;
    Corners.Reserve(3);
    for (uint32 Face = 0; Face < T; Face++)
    {
        Corners.Reset();
        for (int32 J = 0; J < 3; J++)
        {
            const uint32 I = Indices[3 * Face + J];
            if (I >= N)
                return nullptr;
            const float *P = Values + 11 * I;
            const FVertexInstanceID VI = Desc.CreateVertexInstance(IDs[I]);
            Normals[VI] = FVector3f(P[3], P[4], P[5]).GetSafeNormal();
            Colors[VI] = FVector4f(P[8], P[9], P[10], 1.f);
            UVs.Set(VI, 0, FVector2f(P[6], P[7]));
            Corners.Add(VI);
        }
        Desc.CreateTriangle(Group, Corners);
    }
    UPackage *Package = CreatePackage(*PackagePath);
    const FName Name(*FPackageName::GetLongPackageAssetName(PackagePath));
    UStaticMesh *Mesh = NewObject<UStaticMesh>(Package, Name, RF_Public | RF_Standalone);
    Mesh->InitResources();
    Mesh->SetLightingGuid();
    Mesh->GetStaticMaterials().Add(FStaticMaterial(Surface, Slot, Slot));
    FStaticMeshSourceModel &Model = Mesh->AddSourceModel();
    Model.BuildSettings.bGenerateLightmapUVs = false;
    Model.BuildSettings.bUseFullPrecisionUVs = true;
    Model.BuildSettings.bRecomputeNormals = false;
    Model.BuildSettings.bRecomputeTangents = true;
    Model.BuildSettings.bUseMikkTSpace = true;
    Model.BuildSettings.bRemoveDegenerates = true;
    Model.BuildSettings.bGenerateDistanceFieldAsIfTwoSided = Surface->IsTwoSided();
    Mesh->CreateMeshDescription(0, MoveTemp(Desc));
    Mesh->CommitMeshDescription(0);
    Mesh->Build(true);
    Mesh->PostEditChange();
    FAssetRegistryModule::AssetCreated(Mesh);
    Mesh->MarkPackageDirty();
    return Mesh;
}
