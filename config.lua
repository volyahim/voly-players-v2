AC = {}

AC.Settings = {
    ["command"] = "playerlist",
    ["previewCommand"] = "playerlistpreview",
    -- center-right | center-left | top-right | top-left
    ["location"] = "center-right",
}

AC.Admin  = {
    ["control"] = false,--If this is false, anyone can open the menu. If true, the menu can be opened by authorized persons at the bottom.
    ["perms"] = {'superadmin', 'admin', 'mod'}
}