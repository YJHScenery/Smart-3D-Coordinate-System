# Smart 3D Coordinate System

本项目提供两套同主题实现，用于展示一个可交互的三维坐标系与基础几何体：
- QML/Qt Quick 3D 方案（本地原生应用）
- Three.js 方案（浏览器 WebGL）

两套方案都具备坐标轴、网格平面、相机轨道控制、指针拾取坐标与添加立方体/球体等功能。

## 目录结构
- qml/：Qt Quick 3D 主要界面
- src/：Qt Quick 3D 自定义几何体（C++）
- Three.js/：Three.js 方案

## QML 方案（Qt Quick 3D）

### 依赖
- Qt 6.5+（当前 CMake 配置中为 6.9.3）
- CMake 3.30+
- MSVC 2022（Windows）

### 构建
在项目根目录执行：
```
cmake -S . -B build -DCMAKE_PREFIX_PATH="D:/Qt/6.9.3/msvc2022_64"
cmake --build build --config Release
```

### 运行
```
./build/Release/Smart_3D_Coordinate_System.exe
```

### 交互说明
- 左键拖拽：旋转视角
- 滚轮：缩放
- Ctrl+R：重置视角
- 右上角按钮：添加立方体/球体
- 鼠标移动：显示拾取坐标

### 修改方式
- 主要 UI 与交互逻辑在 qml/Main.qml
- 自定义几何体在 src/SimpleGeometry.h/.cpp
- QML 资源入口在 qml.qrc

常见改动点：
- 网格显示与步进：qml/Main.qml 中 GridPlane 组件
- 轴线颜色与粗细：qml/Main.qml 中 AxisHelper 组件
- 球体/立方体尺寸：qml/Main.qml 的 addCube()/addSphere() 与 SimpleGeometry

## Three.js 方案

### 依赖
- 现代浏览器（支持 ES Modules）
- 本地静态服务器（推荐）

本方案通过 importmap 使用 CDN（unpkg）加载 three.js，无需本地依赖安装。

### 运行
在 Three.js 目录启动静态服务器：
```
cd Three.js
python -m http.server 5173
```
浏览器访问：
```
http://localhost:5173
```

### 交互说明
- 左键拖拽：旋转视角
- 滚轮：缩放
- Ctrl+R：重置视角
- 右上角按钮：添加立方体/球体
- 鼠标移动：显示拾取坐标

### 修改方式
- 页面与样式入口：Three.js/index.html
- 主逻辑：Three.js/src/main.js
- 网格：Three.js/src/GridHelper3D.js
- 坐标轴：Three.js/src/AxisHelper.js
- 几何体工厂：Three.js/src/ObjectFactory.js

常见改动点：
- 网格密度与范围：GridHelper3D.js 中 stepSize、maxRange 与 updateStepSize()
- 坐标轴样式：AxisHelper.js 中 axisLength、arrowLength、颜色
- 新增物体类型：ObjectFactory.js 中 createCustomObject()

## 方案对比与选择建议
- QML 方案适合本地工具、桌面应用集成、Qt 生态扩展
- Three.js 方案适合浏览器展示、快速分享与 Web 集成

## 常见问题
- QML 运行提示找不到 QML 模块：确认 Qt 安装完整，或检查 CMAKE_PREFIX_PATH 指向正确的 Qt 目录。
- Three.js 无法加载模块：请通过本地服务器访问，不要直接双击打开 index.html。
