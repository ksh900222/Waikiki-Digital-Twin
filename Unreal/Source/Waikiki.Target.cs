using UnrealBuildTool;
public class WaikikiTarget : TargetRules
{
    public WaikikiTarget(TargetInfo Target) : base(Target)
    {
        Type = TargetType.Game;
        DefaultBuildSettings = BuildSettingsVersion.Latest;
        IncludeOrderVersion = EngineIncludeOrderVersion.Latest;
        ExtraModuleNames.Add("Waikiki");
    }
}
