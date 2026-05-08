/**
 * FitFuel App Configuration
 *
 * To switch between environments, edit API_BASE below and restart Expo.
 *
 * Common values:
 *   - Windows 模拟器/Web:  http://localhost:8000/api/v1
 *   - WSL IP 直连:         http://172.17.59.147:8000/api/v1   (当前 WSL IP)
 *   - 手机 Expo Go (同WiFi): http://<你的Windows局域网IP>:8000/api/v1
 *
 * WSL IP 可能会重启后变化，每次重启 WSL 后跑: hostname -I
 */

const Config = {
  // ====== 改这里 ======
  API_BASE: 'http://localhost:8000/api/v1',

  // ====== 以下一般不用改 ======
  APP_NAME: 'FitFuel',
  VERSION: '1.0.0',
};

export default Config;
