@echo off
chcp 65001 >nul
echo ==========================================
echo     个人博客启动脚本
echo ==========================================
echo.

:: 检查Node.js是否安装
node -v >nul 2>&1
if errorlevel 1 (
    echo [错误] 未检测到Node.js，请先安装Node.js
    echo 下载地址: https://nodejs.org/
    pause
    exit /b 1
)

echo [1/3] 正在检查依赖...
if not exist "node_modules" (
    echo 正在安装依赖，请稍候...
    call npm install
    if errorlevel 1 (
        echo [错误] 依赖安装失败
        pause
        exit /b 1
    )
)

echo [2/3] 依赖检查完成
echo.
echo [3/3] 正在启动博客服务器...
echo.
echo ==========================================
echo  博客地址: http://localhost:3000
echo ==========================================
echo.
echo 功能列表:
echo   - 首页: 查看文章列表
echo   - 留言板: 访客留言互动
echo   - 关于: 个人介绍
echo.
echo 按 Ctrl+C 停止服务器
echo.

node server.js

pause
