import { ref, onUnmounted } from 'vue'
import * as Cesium from 'cesium'

/**
 * Cesium 初始化 Hook
 * @param {string} containerId - 容器 ID
 * @param {Object} options - Cesium Viewer 配置选项
 * @returns {Object} 返回 viewer 实例和工具方法
 */
export function useCesium(containerId = 'cesiumContainer', options = {}) {
  const viewer = ref(null)
  const isReady = ref(false)
  const error = ref(null)

  // 默认配置
  const defaultOptions = {
    animation: false,
    baseLayerPicker: false,
    fullscreenButton: false,
    geocoder: false,
    homeButton: false,
    infoBox: false,
    sceneModePicker: false,
    selectionIndicator: false,
    timeline: false,
    navigationHelpButton: false,
    navigationInstructionsInitiallyVisible: false,
  }

  // 初始化 Cesium Viewer
  const initViewer = (viewerOptions = {}) => {
    try {
      const container = document.getElementById(containerId)
      if (!container) {
        throw new Error(`Container with id "${containerId}" not found`)
      }

      viewer.value = new Cesium.Viewer(containerId, {
        ...defaultOptions,
        ...options,
        ...viewerOptions,
      })

      isReady.value = true
      return viewer.value
    } catch (err) {
      error.value = err
      console.error('Cesium 初始化失败:', err)
      throw err
    }
  }

  // 销毁 Viewer
  const destroyViewer = () => {
    if (viewer.value && !viewer.value.isDestroyed()) {
      viewer.value.destroy()
      viewer.value = null
      isReady.value = false
    }
  }

  // 隐藏版权信息
  const hideCredits = () => {
    if (viewer.value) {
      const creditContainer = viewer.value._cesiumWidget._creditContainer
      if (creditContainer) {
        creditContainer.style.display = 'none'
      }
    }
  }

  // 相机飞到指定位置
  const flyTo = (destination, orientation = {}, duration = 3) => {
    if (!viewer.value) {
      console.warn('Viewer 未初始化')
      return
    }

    viewer.value.camera.flyTo({
      destination,
      orientation: {
        heading: orientation.heading || Cesium.Math.toRadians(0),
        pitch: orientation.pitch || Cesium.Math.toRadians(-45),
        roll: orientation.roll || Cesium.Math.toRadians(0),
      },
      duration,
    })
  }

  // 相机飞到指定经纬度
  const flyToPosition = (longitude, latitude, height = 1500, orientation = {}, duration = 3) => {
    const destination = Cesium.Cartesian3.fromDegrees(longitude, latitude, height)
    flyTo(destination, orientation, duration)
  }

  // 加载 GeoJSON 数据
  const loadGeoJson = async (url) => {
    if (!viewer.value) {
      console.warn('Viewer 未初始化')
      return null
    }

    try {
      const dataSource = await Cesium.GeoJsonDataSource.load(url)
      return viewer.value.dataSources.add(dataSource)
    } catch (err) {
      console.error('加载 GeoJSON 失败:', err)
      throw err
    }
  }

  // 加载地形
  const loadTerrain = async (terrainOptions = {}) => {
    if (!viewer.value) {
      console.warn('Viewer 未初始化')
      return
    }

    try {
      const terrainProvider = await Cesium.createWorldTerrainAsync({
        requestWaterMask: true,
        requestVertexNormals: true,
        ...terrainOptions,
      })
      viewer.value.terrainProvider = terrainProvider
    } catch (err) {
      console.error('加载地形失败:', err)
      throw err
    }
  }

  // 移除默认影像图层
  const removeDefaultImagery = () => {
    if (!viewer.value) return

    const imageLayers = viewer.value.imageryLayers
    if (imageLayers.length > 0) {
      imageLayers.remove(imageLayers.get(0))
    }
  }

  // 添加影像图层
  const addImageryProvider = (provider) => {
    if (!viewer.value) {
      console.warn('Viewer 未初始化')
      return null
    }

    return viewer.value.imageryLayers.addImageryProvider(provider)
  }

  // 添加高德地图
  const addGaodeMap = (options = {}) => {
    const gaodeProvider = new Cesium.UrlTemplateImageryProvider({
      url: 'https://webst02.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}',
      maximumLevel: 18,
      minimumLevel: 1,
      credit: 'Amap',
      ...options,
    })
    return addImageryProvider(gaodeProvider)
  }

  // 添加腾讯影像地图
  const addTencentSatelliteMap = (options = {}) => {
    const tencentProvider = new Cesium.UrlTemplateImageryProvider({
      url: 'https://p2.map.gtimg.com/sateTiles/{z}/{sx}/{sy}/{x}_{reverseY}.jpg?version=400',
      customTags: {
        sx: (imageryProvider, x, y, level) => x >> 4,
        sy: (imageryProvider, x, y, level) => ((1 << level) - y) >> 4,
      },
      ...options,
    })
    return addImageryProvider(tencentProvider)
  }

  // 组件卸载时销毁 viewer
  onUnmounted(() => {
    destroyViewer()
  })

  return {
    viewer,
    isReady,
    error,
    initViewer,
    destroyViewer,
    hideCredits,
    flyTo,
    flyToPosition,
    loadGeoJson,
    loadTerrain,
    removeDefaultImagery,
    addImageryProvider,
    addGaodeMap,
    addTencentSatelliteMap,
  }
}
