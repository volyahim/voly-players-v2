local QBCore = exports['qb-core']:GetCoreObject()
local MenuOpen    = false
local PreviewOpen = false
local PositionMenuOpen = false
local playerList  = {}

local ValidLocations = {
    ['center-right'] = true,
    ['center-left']  = true,
    ['top-right']    = true,
    ['top-left']     = true,
}

local function GetUiLocation()
    local location = AC.Settings.location or 'center-right'
    if not ValidLocations[location] then return 'center-right' end
    return location
end

local function GetPreviewCommand()
    return AC.Settings.previewCommand or 'playerlistpreview'
end

local function CloseUi()
    SendNUIMessage({ type = 'CLOSE' })
    MenuOpen       = false
    PreviewOpen    = false
    PositionMenuOpen = false
    SetNuiFocus(false, false)
end

local function OpenMenu()
    TriggerServerEvent('voly-players:server:manualUpdate')
    Wait(100)
    if playerList then
        SendNUIMessage({
            type = 'OPEN',
            data = {
                activePlayers = playerList,
                location      = GetUiLocation(),
            }
        })
        MenuOpen    = true
        PreviewOpen = false
        PositionMenuOpen = false
    end
end

local function OpenPreview()
    TriggerServerEvent('voly-players:server:manualUpdate')
    Wait(100)
    SendNUIMessage({
        type = 'PREVIEW',
        data = {
            activePlayers  = playerList,
            previewCommand = '/' .. GetPreviewCommand(),
        }
    })
    PreviewOpen = true
    MenuOpen    = false
    PositionMenuOpen = false
end

local function OpenPositionMenu()
    -- If already open, close it
    if PositionMenuOpen then
        SendNUIMessage({ type = 'CLOSE' })
        PositionMenuOpen = false
        SetNuiFocus(false, false)
        return
    end
    MenuOpen    = false
    PreviewOpen = false
    -- Small wait so any previous closing animation finishes
    Wait(50)
    SendNUIMessage({
        type = 'OPEN_POSITION_MENU',
        data = { currentLocation = GetUiLocation() }
    })
    SetNuiFocus(true, true)
    PositionMenuOpen = true
end

local DrawDistance = 3.0
local TextOffset   = 1.1

local function DrawNearbyPlayerIds()
    local myPed    = PlayerPedId()
    local myCoords = GetEntityCoords(myPed)
    for _, player in ipairs(GetActivePlayers()) do
        local ped = GetPlayerPed(player)
        if DoesEntityExist(ped) then
            local coords = GetEntityCoords(ped)
            if #(myCoords - coords) < DrawDistance then
                QBCore.Functions.DrawText3D(
                    coords.x,
                    coords.y,
                    coords.z + TextOffset,
                    tostring(GetPlayerServerId(player))
                )
            end
        end
    end
end

CreateThread(function()
    while true do
        if MenuOpen then
            DrawNearbyPlayerIds()
            Wait(0)
        else
            Wait(500)
        end
    end
end)

RegisterCommand('OpenMenu', function()
    if MenuOpen or PreviewOpen then
        CloseUi()
    else
        OpenMenu()
    end
end, false)

RegisterCommand(GetPreviewCommand(), function()
    if PreviewOpen or PositionMenuOpen then
        CloseUi()
    else
        MenuOpen = false
        TriggerServerEvent('voly-players:server:manualUpdate')
        Wait(100)
        SendNUIMessage({
            type = 'PREVIEW',
            data = {
                activePlayers  = playerList,
                previewCommand = '/' .. GetPreviewCommand(),
            }
        })
        SendNUIMessage({
            type = 'OPEN_POSITION_MENU',
            data = { currentLocation = GetUiLocation() }
        })
        SetNuiFocus(true, true)
        PreviewOpen      = true
        PositionMenuOpen = true
    end
end, false)

RegisterCommand('playerlist', function()
    OpenPositionMenu()
end, false)

RegisterKeyMapping('OpenMenu', 'Player List', 'keyboard', 'INSERT')

RegisterNUICallback('setLocation', function(data, cb)
    local loc = data.location
    if ValidLocations[loc] then
        AC.Settings.location = loc
        SetResourceKvp('voly_playerlist_location', loc)
        QBCore.Functions.Notify('Player list position set to: ' .. loc, 'success', 3000)
    end
    -- Tell React to close the menu
    SendNUIMessage({ type = 'CLOSE' })
    PositionMenuOpen = false
    SetNuiFocus(false, false)
    cb({ ok = true })
end)

RegisterNUICallback('closePositionMenu', function(_, cb)
    PositionMenuOpen = false
    SetNuiFocus(false, false)
    cb({ ok = true })
end)

local saved = GetResourceKvpString('voly_playerlist_location')
if saved and ValidLocations[saved] then
    AC.Settings.location = saved
end

RegisterNetEvent('voly-players:client:manualUpdate')
AddEventHandler('voly-players:client:manualUpdate', function(activePlayers)
    playerList = activePlayers
end)
