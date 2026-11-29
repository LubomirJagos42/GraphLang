/**
 *  @author LuboJ
 *  @description open(device, speedHz, mode)
 *  Opens SPI device (ie. "/dev/spidev0.0" = CE0, "/dev/spidev0.1" = CE1; MOSI GPIO10, MISO GPIO9, SCLK GPIO11) with clock speed and SPI mode 0..3, 8 bits per word. Returns -1 on error.
 *  C++: graphlangSpiOpen({device}, {speedHz}, {mode})
 *  python: graphlang_spi_open({device}, {speedHz}, {mode})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} device - input port, Device path, ie. "/dev/spidev0.0".
 *  @param {int} speedHz - input port, Clock in Hz, ie. 1000000.
 *  @param {int} mode - input port, SPI mode 0..3 (CPOL, CPHA).
 *  @returns {int} fd - output port, Device handle, -1 on error.
 */
HwRaspiZero.SPI.open = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.SPI.open",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // device
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 20.000000));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("device");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Device path, ie. \"/dev/spidev0.0\".";
        // speedHz
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 40.000000));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("speedHz");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Clock in Hz, ie. 1000000.";
        // mode
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 60.000000));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("mode");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "SPI mode 0..3 (CPOL, CPHA).";
        // errorIn
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 80.000000));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#F3D957");
        port.setName("errorIn");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "errorDatatype";
        port.userData.connectionMandatory = false;
        port.userData.docString = "Error/order input, connect errorOut of node which must run before this one.";
        // fd
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 20.000000));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("fd");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.docString = "Device handle, -1 on error.";
        // errorOut
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 80.000000));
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
        shape = this.canvas.paper.path('M0,12L20,12');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,24L20,24');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,36L20,36');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,48L20,48');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,12L100,12');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,48L100,48');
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
        shape = this.canvas.paper.text(0,0,"open");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"open","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>open(device, speedHz, mode)</b> - HwRaspiZero.SPI.open<br/>Opens SPI device (ie. \"/dev/spidev0.0\" = CE0, \"/dev/spidev0.1\" = CE1; MOSI GPIO10, MISO GPIO9, SCLK GPIO11) with clock speed and SPI mode 0..3, 8 bits per word. Returns -1 on error.<ul><li><i>device</i> - Device path, ie. \"/dev/spidev0.0\".</li><li><i>speedHz</i> - Clock in Hz, ie. 1000000.</li><li><i>mode</i> - SPI mode 0..3 (CPOL, CPHA).</li><li><i>fd</i> (output) - Device handle, -1 on error.</li></ul><i>Tip:</i> Enable SPI by raspi-config (Interface Options &gt; SPI).<br/><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["device", "speedHz", "mode"],
    raspiOptionalInputs: [],
    raspiOutput: "fd",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "graphlangSpiOpen({device}, {speedHz}, {mode})", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_spi_open({device}, {speedHz}, {mode})", "requires": []}],
    raspiCppImports: ["#include <linux/spi/spidev.h>", "#include <sys/ioctl.h>", "#include <fcntl.h>", "#include <unistd.h>", "#include <vector>", "#include <map>", "#include <string>", "#include <cstring>", "#include <cstdint>", "#include <cstdio>"],
    raspiPythonImports: ["import os", "import sys", "import fcntl", "import struct", "import ctypes"],
    raspiCppHelper: "//GraphLang HwRaspiZero SPI helpers - Linux spidev (/dev/spidev0.0), no external library\nstatic std::map<int, uint32_t> graphlangSpiSpeedHz;\nstatic int graphlangSpiOpen(const std::string& device, int speedHz, int mode){\n    int fd = open(device.c_str(), O_RDWR | O_CLOEXEC);\n    if (fd < 0){ perror((\"GraphLang SPI open \" + device).c_str()); return -1; }\n    uint8_t spiMode = (uint8_t)(mode & 3);\n    uint8_t bitsPerWord = 8;\n    uint32_t speed = (uint32_t)speedHz;\n    if (ioctl(fd, SPI_IOC_WR_MODE, &spiMode) < 0 || ioctl(fd, SPI_IOC_WR_BITS_PER_WORD, &bitsPerWord) < 0 || ioctl(fd, SPI_IOC_WR_MAX_SPEED_HZ, &speed) < 0){\n        perror(\"GraphLang SPI configure\"); close(fd); return -1;\n    }\n    graphlangSpiSpeedHz[fd] = speed;\n    return fd;\n}\nstatic std::vector<int> graphlangSpiTransfer(int fd, const std::vector<int>& txData){\n    std::vector<int> result;\n    if (fd < 0 || txData.empty()) return result;\n    std::vector<uint8_t> txBytes, rxBytes(txData.size(), 0);\n    for (int value : txData) txBytes.push_back((uint8_t)(value & 0xFF));\n    struct spi_ioc_transfer transfer;\n    std::memset(&transfer, 0, sizeof(transfer));\n    transfer.tx_buf = (uint64_t)(uintptr_t)txBytes.data();\n    transfer.rx_buf = (uint64_t)(uintptr_t)rxBytes.data();\n    transfer.len = (uint32_t)txBytes.size();\n    transfer.speed_hz = graphlangSpiSpeedHz[fd];\n    transfer.bits_per_word = 8;\n    if (ioctl(fd, SPI_IOC_MESSAGE(1), &transfer) < 0){ perror(\"GraphLang SPI transfer\"); return result; }\n    for (uint8_t value : rxBytes) result.push_back(value);\n    return result;\n}\nstatic void graphlangSpiClose(int fd){\n    if (fd >= 0){ graphlangSpiSpeedHz.erase(fd); close(fd); }\n}\n",
    raspiPythonHelper: "# GraphLang HwRaspiZero SPI helpers - Linux spidev by fcntl.ioctl, no external module (spidev not needed)\n_graphlang_spi_speed_hz = {}\n_GRAPHLANG_SPI_IOC_WR_MODE = 0x40016B01\n_GRAPHLANG_SPI_IOC_WR_BITS_PER_WORD = 0x40016B03\n_GRAPHLANG_SPI_IOC_WR_MAX_SPEED_HZ = 0x40046B04\n_GRAPHLANG_SPI_IOC_MESSAGE_1 = 0x40206B00               # _IOW('k', 0, char[32]), one struct spi_ioc_transfer\n\ndef graphlang_spi_open(device, speed_hz, mode):\n    try:\n        fd = os.open(device, os.O_RDWR)\n    except OSError as e:\n        print(\"GraphLang SPI open\", device, e, file=sys.stderr)\n        return -1\n    try:\n        fcntl.ioctl(fd, _GRAPHLANG_SPI_IOC_WR_MODE, struct.pack(\"B\", int(mode) & 3))\n        fcntl.ioctl(fd, _GRAPHLANG_SPI_IOC_WR_BITS_PER_WORD, struct.pack(\"B\", 8))\n        fcntl.ioctl(fd, _GRAPHLANG_SPI_IOC_WR_MAX_SPEED_HZ, struct.pack(\"<I\", int(speed_hz)))\n    except OSError as e:\n        print(\"GraphLang SPI configure\", e, file=sys.stderr)\n        os.close(fd)\n        return -1\n    _graphlang_spi_speed_hz[fd] = int(speed_hz)\n    return fd\n\ndef graphlang_spi_transfer(fd, tx_data):\n    if fd is None or fd < 0 or len(tx_data) == 0:\n        return []\n    length = len(tx_data)\n    tx_buffer = ctypes.create_string_buffer(bytes([int(v) & 0xFF for v in tx_data]), length)\n    rx_buffer = ctypes.create_string_buffer(length)\n    transfer = struct.pack(\"<QQIIHBBBBBB\", ctypes.addressof(tx_buffer), ctypes.addressof(rx_buffer), length,\n                           _graphlang_spi_speed_hz.get(fd, 500000), 0, 8, 0, 0, 0, 0, 0)\n    try:\n        fcntl.ioctl(fd, _GRAPHLANG_SPI_IOC_MESSAGE_1, transfer)\n    except OSError as e:\n        print(\"GraphLang SPI transfer\", e, file=sys.stderr)\n        return []\n    return list(rx_buffer.raw[:length])\n\ndef graphlang_spi_close(fd):\n    if fd is not None and fd >= 0:\n        _graphlang_spi_speed_hz.pop(fd, None)\n        os.close(fd)\n",

});
