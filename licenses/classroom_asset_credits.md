# Web3D 教室资产

教室家具、身体和校服由原项目生成。静态角色的头脸与发型源自 MakeHuman 核心 CC0 资产，源项目提交为 a8bc2d54ff0ac92e78ff71431b1023eda42bf482。[MakeHuman 资产许可](https://static.makehumancommunity.org/about/license.html) · [上游项目](https://github.com/makehumancommunity/makehuman)

Web3D 模型沿用原教室建筑主体。网页 Draco 解码器来自当前 Three.js 依赖，Draco 随附 Apache 2.0 许可，Three.js 随附 MIT 许可。[Draco](https://github.com/google/draco) · [Three.js](https://github.com/mrdoob/three.js)

## 3D 角色与道具

匿名角色使用此前在 Tripo Studio 生成的项目素材。学生01至学生04使用各自原模型的头部和发型，与公用的无家具坐姿身体重新组合。学生05沿用无家具的原坐姿模型。五个模型均独立于桌椅，座位参数保存在 `frontend/public/models/students/manifest.json`。

课桌椅、桌面文具、盆栽和书架为本项目在 Blender 中制作的模型。原木讲台及粉笔套组沿用此前的 Tripo Studio 资产。四件新道具经 Draco 压缩后存放在 `frontend/public/models/props/`。
