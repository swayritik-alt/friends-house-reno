for name in Complete StripsFull PanelFull; do
cat > cam.usda <<END
#usda 1.0
(
    metersPerUnit = 1
    upAxis = "Y"
    subLayers = [@$name.usdz@]
)
def Camera "Cam" {
    float horizontalAperture = 36
    float verticalAperture = 27
    float focalLength = 19
    double3 xformOp:translate = (-0.47,1.34,-1.91)
    float xformOp:rotateY = 187
    float xformOp:rotateX = 17
    uniform token[] xformOpOrder = ["xformOp:translate","xformOp:rotateY","xformOp:rotateX"]
}
END
usdrecord --camera Cam --imageWidth 1200 cam.usda "$name.png"
done
