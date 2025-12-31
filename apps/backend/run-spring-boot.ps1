# Spring Boot 启动脚本
# 自动检测并设置 JAVA_HOME

# 尝试找到 Java 安装目录
$javaExe = (Get-Command java -ErrorAction SilentlyContinue).Source
if ($javaExe) {
    $javaDir = Split-Path $javaExe
    if ($javaDir -like "*javapath*") {
        # 如果是 javapath 符号链接，尝试找到实际的 JDK
        $jdkPath = "C:\Program Files\Java\jdk-21"
        if (Test-Path "$jdkPath\bin\java.exe") {
            $env:JAVA_HOME = $jdkPath
        } else {
            # 查找最新的 JDK
            $jdkDirs = Get-ChildItem "C:\Program Files\Java" -Directory -ErrorAction SilentlyContinue | Where-Object { $_.Name -like "jdk*" }
            if ($jdkDirs) {
                $latestJdk = $jdkDirs | Sort-Object Name -Descending | Select-Object -First 1
                $env:JAVA_HOME = $latestJdk.FullName
            } else {
                Write-Host "Warning: Could not find JDK installation. Please set JAVA_HOME manually." -ForegroundColor Yellow
            }
        }
    } else {
        $env:JAVA_HOME = Split-Path $javaDir
    }
} else {
    Write-Host "Error: Java not found. Please install Java 17+ and ensure it's in your PATH." -ForegroundColor Red
    exit 1
}

Write-Host "Using JAVA_HOME: $env:JAVA_HOME" -ForegroundColor Green

# 运行 Maven Wrapper
& .\mvnw.cmd spring-boot:run

