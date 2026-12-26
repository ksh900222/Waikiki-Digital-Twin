using UnrealBuildTool;
public class WaikikiEditor : ModuleRules
{
    public WaikikiEditor(ReadOnlyTargetRules Target) : base(Target)
    {
        PCHUsage = PCHUsageMode.UseExplicitOrSharedPCHs;
        PublicDependencyModuleNames.AddRange(new [] { "Core", "CoreUObject", "Engine" });
        PrivateDependencyModuleNames.AddRange(new [] { "UnrealEd", "MeshDescription", "StaticMeshDescription", "AssetRegistry" });
    }
}
