using UnrealBuildTool;
public class WaikikiEditorTarget : TargetRules
{
    public WaikikiEditorTarget(TargetInfo Target) : base(Target)
    {
        Type = TargetType.Editor;
        DefaultBuildSettings = BuildSettingsVersion.Latest;
        IncludeOrderVersion = EngineIncludeOrderVersion.Latest;
        ExtraModuleNames.Add("Waikiki");
        ExtraModuleNames.Add("WaikikiEditor");
    }
}
