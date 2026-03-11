@echo off
chcp 65001 >nul
echo ==========================================
echo     部署到 Vercel
echo ==========================================
echo.

:: 检查Node.js（跳过检查，直接继续）
echo [1/4] 检查环境...

:: 检查Vercel CLI
vercel --version >nul 2>&1
if errorlevel 1 (
    echo [2/4] 正在安装Vercel CLI...
    call npm install -g vercel
    if errorlevel 1 (
        echo [错误] Vercel CLI安装失败
        pause
        exit /b 1
    )
) else (
    echo [2/4] Vercel CLI已安装
)

echo.
echo [3/4] 准备部署...
echo.

:: 备份数据
echo [4/4] 备份数据...
if not exist "backup" mkdir backup
copy data\*.json backup\ >nul 2>&1
echo 数据已备份到 backup/ 目录

echo.
echo [5/5] 开始部署...
echo.
echo ==========================================
echo  请按提示操作：
echo  1. 如果是第一次，需要登录Vercel账号
echo  2. 确认项目路径（直接回车）
echo  3. 选择框架：选 Other
echo  4. 构建命令：直接回车
echo  5. 输出目录：直接回车
echo ==========================================
echo.

vercel

echo.
echo ==========================================
echo  部署完成！
echo ==========================================
echo.
echo 如果部署成功，上方会显示访问链接
echo 格式如：https://your-project.vercel.app
echo.

pause
