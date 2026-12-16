// Metro config: lets the app import the shared contract package that lives outside the project root
// (`@gentle/shared` → ../../packages/shared-types/src) on iOS, Android and web.
const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const projectRoot = __dirname;
const sharedRoot = path.resolve(projectRoot, '../../packages/shared-types');

const config = getDefaultConfig(projectRoot);

config.watchFolders = [...(config.watchFolders ?? []), sharedRoot];
config.resolver.nodeModulesPaths = [path.resolve(projectRoot, 'node_modules')];
config.resolver.extraNodeModules = {
  ...(config.resolver.extraNodeModules ?? {}),
  '@gentle/shared': path.join(sharedRoot, 'src'),
};

module.exports = config;
