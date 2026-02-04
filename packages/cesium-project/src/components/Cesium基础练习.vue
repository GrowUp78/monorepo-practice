
<template>
  <div id="cesiumContainer"></div>
</template>

<script setup>
import * as Cesium from 'cesium'
import { onMounted } from 'vue';

onMounted(() => {
  const viewer = new Cesium.Viewer('cesiumContainer', {
    animation: false,
     animation:false,//动画小部件
    baseLayerPicker:false,//地图图层组件
    fullscreenButton:false,//全屏组件
    geocoder:false,//地理编码搜索组件
    homeButton:false,//首页组件
    infoBox:false,//信息框
    sceneModePicker:false,//场景模式
    selectionIndicator:false,//选取指示器组件
    timeline:false,//时间轴
    navigationHelpButton:false,//帮助按钮
    navigationInstructionsInitiallyVisible:false, 
  })
  // 版权去除方式一：   // 隐藏logo信息
  // viewer._cesiumWidget._creditContainer.style.display = 'none'


  // initDest(viewer)

  // initMap(viewer)
  // initDx(viewer)
  // initGeoJson(viewer)


})





// json 数据
const initGeoJson = async (viewer) => {
  const geoJson = await Cesium.GeoJsonDataSource.load('https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json')
  viewer.dataSources.add(geoJson)
} 


// 地形
const initDx = async (viewer) => {
  // 加载地形数据
  const terrainProvider = await  Cesium.createWorldTerrainAsync({
    // url:Cesium.IonResource.fromAssetId(3956),
    requestWaterMask:true,//请求水体效果所需要的海岸线数据
    requestVertexNormals:true,//请求地形照明数据
  })
  viewer.terrainProvider = terrainProvider 
}


const initMap = (viewer) => {
  const imageLayers = viewer.imageryLayers
  console.log(imageLayers, 'imageLayers', imageLayers.get(0)) // 默认记载必应地图 清楚Cesium默认加载的影像地图数据(默认是加载的bing地图)
  imageLayers.remove(imageLayers.get(0)) // 删除默认地图


  const gaodeImageryProvider = new Cesium.UrlTemplateImageryProvider({
    url: 'https://webst02.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}',
    maximumLevel: 18,
    minimumLevel: 1,
    credit: 'Amap'
  }); 
  imageLayers.addImageryProvider(gaodeImageryProvider);


  const tencentImageryProvider = new Cesium.UrlTemplateImageryProvider({// 影像图 
  url: "https://p2.map.gtimg.com/sateTiles/{z}/{sx}/{sy}/{x}_{reverseY}.jpg?version=400", 
  customTags: { 
        sx: function(imageryProvider, x, y, level) { return x >> 4; }, 
        sy: function(imageryProvider, x, y, level) { return ((1 << level) - y) >> 4 }
      }
  });
  imageLayers.addImageryProvider(tencentImageryProvider);

  console.log(imageLayers, 'imageLayers', imageLayers.get(0))
}

const initDest = (viewer) => {
  // 定义目标位置和视角
  var targetPosition = Cesium.Cartesian3.fromDegrees(-75.62898254394531, 40.02804946899414, 1500);
  var heading = Cesium.Math.toRadians(90.0);
  var pitch = Cesium.Math.toRadians(-45.0);
  var roll = Cesium.Math.toRadians(0.0);

  // 相机飞到目标点
  viewer.camera.flyTo({
    destination: targetPosition,
    orientation: {
      heading:heading,
      pitch:pitch,
      roll:roll
    },
    duration: 3 // 飞行动画时长
  });
}


</script>


<style>
/*版权去除方式二：可以写在全局样式中 */
      .cesium-widget-credits{
        display: none !important;
      }

</style>

<!-- https://cloud.tencent.com/developer/article/2340504 -->
