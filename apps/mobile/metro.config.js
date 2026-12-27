// Metro config: lets the app import the workspace packages that live outside the project root on iOS, Android and web:
//   `@gentle/shared`   → ../../packages/shared-types/src  (API contract types)
//   `@gentlingo/brand` → ../../packages/brand             (tokens, icons, Tomo illustrations; PNG @1x/@2x/@3x assets)
const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const projectRoot = __dirname;
const sharedRoot = path.resolve(projectRoot, '../../packages/shared-types');
const brandRoot = path.resolve(projectRoot, '../../packages/brand');

const config = getDefaultConfig(projectRoot);

config.watchFolders = [...(config.watchFolders ?? []), sharedRoot, brandRoot];
config.resolver.nodeModulesPaths = [path.resolve(projectRoot, 'node_modules')];
config.resolver.extraNodeModules = {
  ...(config.resolver.extraNodeModules ?? {}),
  '@gentle/shared': path.join(sharedRoot, 'src'),
  '@gentlingo/brand': brandRoot,
};
// The brand package carries its own build tooling (opentype.js, generators); the app never imports it.
config.resolver.blockList = [
  ...[].concat(config.resolver.blockList ?? []),
  new RegExp(`${path.join(brandRoot, 'node_modules').replace(/[\\/]/g, '[\\\\/]')}[\\\\/].*`),
  new RegExp(`${path.join(brandRoot, 'src').replace(/[\\/]/g, '[\\\\/]')}[\\\\/].*`),
];

module.exports = config;
