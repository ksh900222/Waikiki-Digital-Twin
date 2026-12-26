#pragma once
#include "CoreMinimal.h"
#include "Kismet/BlueprintFunctionLibrary.h"
#include "StreetImport.generated.h"

class UStaticMesh;
class UMaterialInterface;

UCLASS()
class WAIKIKIEDITOR_API UStreetImport : public UBlueprintFunctionLibrary
{
    GENERATED_BODY()
  public:
    UFUNCTION(BlueprintCallable, Category = "Waikiki")
    static UStaticMesh *ImportBlock(const FString &Filename, const FString &PackagePath,
                                    UMaterialInterface *Surface);
};
