local QBCore = exports['qb-core']:GetCoreObject()

local function BuildPlayerEntry(source)
    local Player = QBCore.Functions.GetPlayer(source)
    if not Player then return nil end

    return {
        name = GetPlayerName(source) or 'Unknown',
        id = source,
    }
end

local function HasMenuAccess(source)
    if not AC.Admin.control then
        return true
    end

    for _, perm in ipairs(AC.Admin.perms) do
        if QBCore.Functions.HasPermission(source, perm) then
            return true
        end
    end

    return false
end

RegisterNetEvent('voly-players:server:manualUpdate', function()
    local src = source

    if not HasMenuAccess(src) then
        TriggerClientEvent('QBCore:Notify', src, 'You do not have access to the player list.', 'error')
        return
    end

    local activePlayers = {}

    for _, playerId in pairs(QBCore.Functions.GetPlayers()) do
        local entry = BuildPlayerEntry(playerId)
        if entry then
            activePlayers[#activePlayers + 1] = entry
        end
    end

    table.sort(activePlayers, function(a, b)
        return a.id < b.id
    end)

    TriggerClientEvent('voly-players:client:manualUpdate', src, activePlayers)
end)