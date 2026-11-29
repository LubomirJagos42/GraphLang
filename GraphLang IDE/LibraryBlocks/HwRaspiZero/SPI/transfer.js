/**
 *  @author LuboJ
 *  @description transfer(fd, txData)
 *  Full duplex transfer: sends bytes and returns bytes received at same time (same count), chip select is active during whole transfer.
 *  C++: graphlangSpiTransfer({fd}, {txData})
 *  python: graphlang_spi_transfer({fd}, {txData})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} fd - input port, SPI device handle from SPI.open.
 *  @param {vector<int>} txData - input port, Bytes to send (0..255).
 *  @returns {vector<int>} rxData - output port, Received bytes.
 */
HwRaspiZero.SPI.transfer = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.SPI.transfer",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // fd
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("fd");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "SPI device handle from SPI.open.";
        // txData
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("txData");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "vector<int>";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Bytes to send (0..255).";
        // errorIn
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 73.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#F3D957");
        port.setName("errorIn");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "errorDatatype";
        port.userData.connectionMandatory = false;
        port.userData.docString = "Error/order input, connect errorOut of node which must run before this one.";
        // rxData
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("rxData");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "vector<int>";
        port.userData.docString = "Received bytes.";
        // errorOut
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 73.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#F3D957");
        port.setName("errorOut");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "errorDatatype";
        port.userData.docString = "Error/order output, connect to errorIn of node which must run after this one.";

        this.persistPorts=false;
    },

    createShapeElement : function()
    {
        var shape = this._super();
        this.originalWidth = 100;
        this.originalHeight= 60;
        return shape;
    },

    createSet: function(){
        this.canvas.paper.setStart();
        // BoundingBox
        shape = this.canvas.paper.path("M0,0 L100,0 L100,60 L0,60");
        shape.attr({"stroke":"none","stroke-width":0,"fill":"none"});
        shape.data("name","BoundingBox");

        // Line
        shape = this.canvas.paper.path('M0,20L20,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,32L20,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,44L20,44');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,20L100,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,44L100,44');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M42,17L62,17L62,41L42,41Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Rectangle");
        // Line
        shape = this.canvas.paper.path('M33,20L42,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M33,26L42,26');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M33,32L42,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M33,38L42,38');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,"SPI");
        shape.attr({"x":52,"y":29,"text-anchor":"middle","text":"SPI","font-size":8,"stroke":"none","fill":"#FFFFFF","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"SPI");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"SPI","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"transfer");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"transfer","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

   applyAlpha: function()
   {
   },

   layerGet: function(name, attributes)
   {
      if(this.svgNodes===null) return null;

      var result=null;
      this.svgNodes.some(function(shape){
         if(shape.data("name")===name){
            result=shape;
         }
         return result!==null;
      });

      return result;
   },

   layerAttr: function(name, attributes)
   {
     if(this.svgNodes===null) return;

     this.svgNodes.forEach(function(shape){
             if(shape.data("name")===name){
                  shape.attr(attributes);
             }
     });
   },

   layerShow: function(name, flag, duration)
   {
      if(this.svgNodes===null) return;

      if(duration){
        this.svgNodes.forEach(function(node){
            if(node.data("name")===name){
                if(flag){
                    node.attr({ opacity : 0 }).show().animate({ opacity : 1 }, duration);
                }
                else{
                    node.animate({ opacity : 0 }, duration, function () { this.hide() });
                }
            }
        });
      }
      else{
          this.svgNodes.forEach(function(node){
              if(node.data("name")===name){
                   if(flag){node.show();}
                   else{node.hide();}
               }
           });
      }
   },

    getParameterSettings: function()
    {
        return [];
    },

    /**
     * @method
     */
    addPort: function(port, locator)
    {
        this._super(port, locator);
        return port;
    },

    /**
     * @method
     * Return an objects with all important attributes for XML or JSON serialization
     *
     * @returns {Object}
     */
    getPersistentAttributes : function()
    {
        var memento = this._super();

        // add all decorations to the memento
        //
        memento.labels = [];
        this.children.each(function(i,e){
            var labelJSON = e.figure.getPersistentAttributes();
            labelJSON.locator=e.locator.NAME;
            memento.labels.push(labelJSON);
        });

        return memento;
    },

    /**
     * @method
     * Read all attributes from the serialized properties and transfer them into the shape.
     *
     * @param {Object} memento
     * @returns
     */
    setPersistentAttributes : function(memento)
    {
        var symbolWidth = this.getWidth(), symbolHeight = this.getHeight();  //size from init(), older schematics stored different sizes which would stretch current shape
        this._super(memento);
        this.setDimension(symbolWidth, symbolHeight);

        // remove all decorations created in the constructor of this element
        //
        this.resetChildren();

        // and add all children of the JSON document.
        //
        $.each(memento.labels, $.proxy(function(i,json){
            // create the figure stored in the JSON
            var figure =  eval("new "+json.type+"()");

            // apply all attributes
            figure.attr(json);

            // instantiate the locator
            var locator =  eval("new "+json.locator+"()");

            // add the new figure as child to this figure
            this.add(figure, locator);
        },this));
    },

    symbolPicture: "data:image/png;base64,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",

    jsonDocument: [],

    docString: "<b>transfer(fd, txData)</b> - HwRaspiZero.SPI.transfer<br/>Full duplex transfer: sends bytes and returns bytes received at same time (same count), chip select is active during whole transfer.<ul><li><i>fd</i> - SPI device handle from SPI.open.</li><li><i>txData</i> - Bytes to send (0..255).</li><li><i>rxData</i> (output) - Received bytes.</li></ul><i>Tip:</i> To read n bytes send n dummy bytes (0).<br/><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["fd", "txData"],
    raspiOptionalInputs: [],
    raspiOutput: "rxData",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "graphlangSpiTransfer({fd}, {txData})", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_spi_transfer({fd}, {txData})", "requires": []}],
    raspiCppImports: ["#include <linux/spi/spidev.h>", "#include <sys/ioctl.h>", "#include <fcntl.h>", "#include <unistd.h>", "#include <vector>", "#include <map>", "#include <string>", "#include <cstring>", "#include <cstdint>", "#include <cstdio>"],
    raspiPythonImports: ["import os", "import sys", "import fcntl", "import struct", "import ctypes"],
    raspiCppHelper: "//GraphLang HwRaspiZero SPI helpers - Linux spidev (/dev/spidev0.0), no external library\nstatic std::map<int, uint32_t> graphlangSpiSpeedHz;\nstatic int graphlangSpiOpen(const std::string& device, int speedHz, int mode){\n    int fd = open(device.c_str(), O_RDWR | O_CLOEXEC);\n    if (fd < 0){ perror((\"GraphLang SPI open \" + device).c_str()); return -1; }\n    uint8_t spiMode = (uint8_t)(mode & 3);\n    uint8_t bitsPerWord = 8;\n    uint32_t speed = (uint32_t)speedHz;\n    if (ioctl(fd, SPI_IOC_WR_MODE, &spiMode) < 0 || ioctl(fd, SPI_IOC_WR_BITS_PER_WORD, &bitsPerWord) < 0 || ioctl(fd, SPI_IOC_WR_MAX_SPEED_HZ, &speed) < 0){\n        perror(\"GraphLang SPI configure\"); close(fd); return -1;\n    }\n    graphlangSpiSpeedHz[fd] = speed;\n    return fd;\n}\nstatic std::vector<int> graphlangSpiTransfer(int fd, const std::vector<int>& txData){\n    std::vector<int> result;\n    if (fd < 0 || txData.empty()) return result;\n    std::vector<uint8_t> txBytes, rxBytes(txData.size(), 0);\n    for (int value : txData) txBytes.push_back((uint8_t)(value & 0xFF));\n    struct spi_ioc_transfer transfer;\n    std::memset(&transfer, 0, sizeof(transfer));\n    transfer.tx_buf = (uint64_t)(uintptr_t)txBytes.data();\n    transfer.rx_buf = (uint64_t)(uintptr_t)rxBytes.data();\n    transfer.len = (uint32_t)txBytes.size();\n    transfer.speed_hz = graphlangSpiSpeedHz[fd];\n    transfer.bits_per_word = 8;\n    if (ioctl(fd, SPI_IOC_MESSAGE(1), &transfer) < 0){ perror(\"GraphLang SPI transfer\"); return result; }\n    for (uint8_t value : rxBytes) result.push_back(value);\n    return result;\n}\nstatic void graphlangSpiClose(int fd){\n    if (fd >= 0){ graphlangSpiSpeedHz.erase(fd); close(fd); }\n}\n",
    raspiPythonHelper: "# GraphLang HwRaspiZero SPI helpers - Linux spidev by fcntl.ioctl, no external module (spidev not needed)\n_graphlang_spi_speed_hz = {}\n_GRAPHLANG_SPI_IOC_WR_MODE = 0x40016B01\n_GRAPHLANG_SPI_IOC_WR_BITS_PER_WORD = 0x40016B03\n_GRAPHLANG_SPI_IOC_WR_MAX_SPEED_HZ = 0x40046B04\n_GRAPHLANG_SPI_IOC_MESSAGE_1 = 0x40206B00               # _IOW('k', 0, char[32]), one struct spi_ioc_transfer\n\ndef graphlang_spi_open(device, speed_hz, mode):\n    try:\n        fd = os.open(device, os.O_RDWR)\n    except OSError as e:\n        print(\"GraphLang SPI open\", device, e, file=sys.stderr)\n        return -1\n    try:\n        fcntl.ioctl(fd, _GRAPHLANG_SPI_IOC_WR_MODE, struct.pack(\"B\", int(mode) & 3))\n        fcntl.ioctl(fd, _GRAPHLANG_SPI_IOC_WR_BITS_PER_WORD, struct.pack(\"B\", 8))\n        fcntl.ioctl(fd, _GRAPHLANG_SPI_IOC_WR_MAX_SPEED_HZ, struct.pack(\"<I\", int(speed_hz)))\n    except OSError as e:\n        print(\"GraphLang SPI configure\", e, file=sys.stderr)\n        os.close(fd)\n        return -1\n    _graphlang_spi_speed_hz[fd] = int(speed_hz)\n    return fd\n\ndef graphlang_spi_transfer(fd, tx_data):\n    if fd is None or fd < 0 or len(tx_data) == 0:\n        return []\n    length = len(tx_data)\n    tx_buffer = ctypes.create_string_buffer(bytes([int(v) & 0xFF for v in tx_data]), length)\n    rx_buffer = ctypes.create_string_buffer(length)\n    transfer = struct.pack(\"<QQIIHBBBBBB\", ctypes.addressof(tx_buffer), ctypes.addressof(rx_buffer), length,\n                           _graphlang_spi_speed_hz.get(fd, 500000), 0, 8, 0, 0, 0, 0, 0)\n    try:\n        fcntl.ioctl(fd, _GRAPHLANG_SPI_IOC_MESSAGE_1, transfer)\n    except OSError as e:\n        print(\"GraphLang SPI transfer\", e, file=sys.stderr)\n        return []\n    return list(rx_buffer.raw[:length])\n\ndef graphlang_spi_close(fd):\n    if fd is not None and fd >= 0:\n        _graphlang_spi_speed_hz.pop(fd, None)\n        os.close(fd)\n",

});
