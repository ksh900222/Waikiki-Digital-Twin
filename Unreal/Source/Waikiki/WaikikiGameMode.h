#pragma once
#include "CoreMinimal.h"
#include "GameFramework/GameModeBase.h"
#include "GameFramework/Pawn.h"
#include "WaikikiGameMode.generated.h"

class UCameraComponent;
class UStaticMeshComponent;

UCLASS()
class WAIKIKI_API AWaikikiGameMode : public AGameModeBase
{
    GENERATED_BODY()
  public:
    AWaikikiGameMode();
};

UCLASS()
class WAIKIKI_API AKalakauaWalker : public APawn
{
    GENERATED_BODY()
  public:
    AKalakauaWalker();
    virtual void BeginPlay() override;
    virtual void Tick(float DeltaSeconds) override;

  private:
    UPROPERTY() TObjectPtr<UCameraComponent> Eye;
    UPROPERTY() TArray<TObjectPtr<UStaticMeshComponent>> Cars;
    TArray<FVector4> Path;
    TArray<uint8> Obstacles;
    TArray<double> FrameTimes;
    TArray<float> Stations;
    double Last = 0, Began = 0, Elapsed = 0;
    bool bMeasuring = false, bAuto = true, bComplete = false;
    void Follow(double Time);
    void Report();
    bool Walkable(FVector P) const;
};
