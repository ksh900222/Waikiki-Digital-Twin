#include "WaikikiGameMode.h"
#include "Camera/CameraComponent.h"
#include "Components/StaticMeshComponent.h"
#include "Engine/GameViewportClient.h"
#include "Engine/StaticMesh.h"
#include "Engine/World.h"
#include "GameFramework/PlayerController.h"
#include "HAL/FileManager.h"
#include "HAL/PlatformTime.h"
#include "InputCoreTypes.h"
#include "Misc/CommandLine.h"
#include "Misc/FileHelper.h"
#include "Misc/Parse.h"
#include "Misc/Paths.h"
#include "Modules/ModuleManager.h"

IMPLEMENT_PRIMARY_GAME_MODULE(FDefaultGameModuleImpl, Waikiki, "Waikiki");

AWaikikiGameMode::AWaikikiGameMode()
{
    DefaultPawnClass = AKalakauaWalker::StaticClass();
}

AKalakauaWalker::AKalakauaWalker()
{
    PrimaryActorTick.bCanEverTick = true;
    Eye = CreateDefaultSubobject<UCameraComponent>(TEXT("Eye"));
    SetRootComponent(Eye);
    Eye->FieldOfView = 91.49f; // 60 degrees vertically at 16:9
    Eye->bConstrainAspectRatio = false;
    Eye->bUsePawnControlRotation = false;
    Eye->PostProcessSettings.bOverride_AutoExposureMinBrightness = true;
    Eye->PostProcessSettings.bOverride_AutoExposureMaxBrightness = true;
    Eye->PostProcessSettings.AutoExposureMinBrightness = 7.f;
    Eye->PostProcessSettings.AutoExposureMaxBrightness = 13.f;
    Eye->PostProcessSettings.bOverride_AutoExposureBias = true;
    Eye->PostProcessSettings.AutoExposureBias = .35f;
    Eye->PostProcessSettings.bOverride_BloomIntensity = true;
    Eye->PostProcessSettings.BloomIntensity = .25f;
    Eye->PostProcessSettings.bOverride_VignetteIntensity = true;
    Eye->PostProcessSettings.VignetteIntensity = .19f;
}

void AKalakauaWalker::BeginPlay()
{
    Super::BeginPlay();
    bMeasuring = FParse::Param(FCommandLine::Get(), TEXT("WalkBench"));
    const FString Directory = FPaths::ProjectContentDir() / TEXT("Route");
    TArray<FString> Rows;
    FFileHelper::LoadFileToStringArray(Rows, *(Directory / TEXT("route.csv")));
    for (const FString &Row : Rows)
    {
        TArray<FString> Fields;
        if (Row.ParseIntoArray(Fields, TEXT(",")) == 4)
            Path.Emplace(FCString::Atod(*Fields[0]), FCString::Atod(*Fields[1]), FCString::Atod(*Fields[2]),
                         FCString::Atod(*Fields[3]));
    }
    if (Path.Num() != 1001 ||
        !FFileHelper::LoadFileToArray(Obstacles, *(Directory / TEXT("collision.bin"))) ||
        Obstacles.Num() != 1101 * 571)
    {
        UE_LOG(LogTemp, Fatal, TEXT("Kalakaua route data missing or incomplete"));
        return;
    }
    for (int32 I = 0; I < 12; I++)
    {
        const FString Asset = FString::Printf(TEXT("/Game/Walk/Vehicles/Drive%d.Drive%d"), I % 5, I % 5);
        UStaticMesh *Mesh = LoadObject<UStaticMesh>(nullptr, *Asset);
        if (!Mesh)
        {
            UE_LOG(LogTemp, Fatal, TEXT("Missing vehicle %s"), *Asset);
            return;
        }
        UStaticMeshComponent *Part = NewObject<UStaticMeshComponent>(this);
        Part->SetMobility(EComponentMobility::Movable);
        Part->SetCollisionEnabled(ECollisionEnabled::NoCollision);
        Part->SetStaticMesh(Mesh);
        Part->SetAbsolute(true, true, true);
        Part->RegisterComponent();
        Cars.Add(Part);
    }
    Follow(0);
    Began = Last = FPlatformTime::Seconds();
}

bool AKalakauaWalker::Walkable(FVector P) const
{
    const int32 I = FMath::RoundToInt(P.X / 10) + 650, J = FMath::RoundToInt(P.Y / 10) + 320;
    return I >= 0 && I <= 1100 && J >= 0 && J <= 570 && !Obstacles[J * 1101 + I];
}

void AKalakauaWalker::Follow(double Time)
{
    const double Index = FMath::Clamp(Time * 15.8, 0., 1000.);
    const int32 I = FMath::Min(999, static_cast<int32>(Index));
    const FVector4 V = Path[I] + (Path[I + 1] - Path[I]) * (Index - I);
    SetActorLocationAndRotation(FVector(V.X, V.Y, 161.6), FRotator(V.W, V.Z, 0.));
}

void AKalakauaWalker::Tick(float DeltaSeconds)
{
    Super::Tick(DeltaSeconds);
    if (bComplete || Path.IsEmpty())
        return;
    const double Now = FPlatformTime::Seconds(), Dt = Now - Last;
    Last = Now;
    if (bMeasuring && Now - Began < 12.)
        return;
    APlayerController *PC = Cast<APlayerController>(GetController());
    if (PC && !bMeasuring)
    {
        const int32 X = int32(PC->IsInputKeyDown(EKeys::W)) - PC->IsInputKeyDown(EKeys::S);
        const int32 Y = int32(PC->IsInputKeyDown(EKeys::D)) - PC->IsInputKeyDown(EKeys::A);
        const int32 H = int32(PC->IsInputKeyDown(EKeys::Right)) - PC->IsInputKeyDown(EKeys::Left);
        const int32 V = int32(PC->IsInputKeyDown(EKeys::Up)) - PC->IsInputKeyDown(EKeys::Down);
        float DX = 0, DY = 0;
        PC->GetInputMouseDelta(DX, DY);
        if (X || Y || H || V || FMath::Abs(DX) + FMath::Abs(DY) > .25f)
            bAuto = false;
        if (PC->WasInputKeyJustPressed(EKeys::SpaceBar))
        {
            Elapsed = 0.;
            bAuto = true;
        }
        if (!bAuto)
        {
            FRotator Look = GetActorRotation();
            Look.Yaw += DX * .14 + H * DeltaSeconds * 80.;
            Look.Pitch = FMath::Clamp(Look.Pitch + DY * .14 + V * DeltaSeconds * 65., -82., 82.);
            SetActorRotation(Look);
            const FVector Walk = FRotator(0, Look.Yaw, 0).RotateVector(FVector(X, Y, 0).GetSafeNormal()) *
                                 FMath::Min(DeltaSeconds, .06f) * 172.;
            FVector At = GetActorLocation();
            if (Walkable(At + FVector(Walk.X, 0, 0)))
                At.X += Walk.X;
            if (Walkable(At + FVector(0, Walk.Y, 0)))
                At.Y += Walk.Y;
            At.Z = 161.6 - 12. * FMath::Clamp((6.99 - FMath::Abs(At.Y / 100. - .4)) / .35, 0., 1.);
            SetActorLocation(At);
        }
    }
    if (bAuto)
    {
        if (bMeasuring)
        {
            FrameTimes.Add(Dt * 1000.);
            Stations.Add(float(Elapsed * 1.58));
        }
        Elapsed += Dt;
        Follow(Elapsed);
        if (Elapsed >= 100. / 1.58)
        {
            bAuto = false;
            if (bMeasuring)
            {
                bComplete = true;
                Report();
                return;
            }
        }
    }
    for (int32 I = 0; I < Cars.Num(); I++)
    {
        const int32 Lane = I % 4;
        const double T = bMeasuring ? Elapsed : Now - Began;
        const double X = FMath::Fmod(1860. + I * 6773. + T * (724. + Lane * 42.), 19200.) - 9600.;
        Cars[I]->SetWorldLocation(FVector(X, 40. + (Lane - 1.5) * 341., -11.55));
    }
}

void AKalakauaWalker::Report()
{
    FVector2D Size = FVector2D::ZeroVector;
    if (UGameViewportClient *Viewport = GetWorld()->GetGameViewport())
        Viewport->GetViewportSize(Size);
    FString Csv = TEXT("metres,frame_ms,width,height\n");
    for (int32 I = 0; I < FrameTimes.Num(); ++I)
        Csv += FString::Printf(TEXT("%.4f,%.5f,%.0f,%.0f\n"), Stations[I], FrameTimes[I], Size.X, Size.Y);
    const FString File = FPaths::ProjectSavedDir() / TEXT("WalkFrames.csv");
    if (!FFileHelper::SaveStringToFile(Csv, *File, FFileHelper::EEncodingOptions::ForceUTF8WithoutBOM))
        UE_LOG(LogTemp, Error, TEXT("Could not write %s"), *File);
    FPlatformMisc::RequestExit(false);
}
