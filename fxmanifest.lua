fx_version 'cerulean'
game 'gta5'

author 'Volyahim'
description 'Modern Player List V2 - React UI'

client_scripts {
  'config.lua',
  'client/client.lua',
}

server_scripts {
  '@mysql-async/lib/MySQL.lua',
  'server/server.lua',
  'config.lua',
}

ui_page 'html/index.html'

files {
  'html/index.html',
  'html/*.js',
  'html/*.css',
}