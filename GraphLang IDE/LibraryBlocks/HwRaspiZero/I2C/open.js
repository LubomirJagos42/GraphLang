/**
 *  @author LuboJ
 *  @description open(device, address)
 *  Opens I2C bus device (ie. "/dev/i2c-1", pins GPIO2 SDA, GPIO3 SCL) and selects slave with 7 bit address (ie. 0x48 = 72). Returns -1 on error.
 *  C++: graphlangI2cOpen({device}, {address})
 *  python: graphlang_i2c_open({device}, {address})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} device - input port, Bus device, ie. "/dev/i2c-1".
 *  @param {int} address - input port, 7 bit slave address.
 *  @returns {int} fd - output port, Device handle, -1 on error.
 */
HwRaspiZero.I2C.open = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.I2C.open",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // device
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("device");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Bus device, ie. \"/dev/i2c-1\".";
        // address
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("address");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "7 bit slave address.";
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
        // fd
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("fd");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.docString = "Device handle, -1 on error.";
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

        // Line
        shape = this.canvas.paper.path('M28,20L72,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M28,38L72,38');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M40,20L40,25');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M60,38L60,33');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,"I2C");
        shape.attr({"x":50,"y":29,"text-anchor":"middle","text":"I2C","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"I2C");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"I2C","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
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

    docString: "<b>open(device, address)</b> - HwRaspiZero.I2C.open<br/>Opens I2C bus device (ie. \"/dev/i2c-1\", pins GPIO2 SDA, GPIO3 SCL) and selects slave with 7 bit address (ie. 0x48 = 72). Returns -1 on error.<ul><li><i>device</i> - Bus device, ie. \"/dev/i2c-1\".</li><li><i>address</i> - 7 bit slave address.</li><li><i>fd</i> (output) - Device handle, -1 on error.</li></ul><i>Tip:</i> Enable I2C by raspi-config (Interface Options &gt; I2C), find address by i2cdetect -y 1. Open one handle per slave.<br/><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["device", "address"],
    raspiOptionalInputs: [],
    raspiOutput: "fd",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "graphlangI2cOpen({device}, {address})", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_i2c_open({device}, {address})", "requires": []}],
    raspiCppImports: ["#include <linux/i2c-dev.h>", "#include <sys/ioctl.h>", "#include <fcntl.h>", "#include <unistd.h>", "#include <vector>", "#include <string>", "#include <cstdint>", "#include <cstdio>"],
    raspiPythonImports: ["import os", "import sys", "import fcntl"],
    raspiCppHelper: "//GraphLang HwRaspiZero I2C helpers - Linux i2c-dev (/dev/i2c-1), no external library\nstatic int graphlangI2cOpen(const std::string& device, int address){\n    int fd = open(device.c_str(), O_RDWR | O_CLOEXEC);\n    if (fd < 0){ perror((\"GraphLang I2C open \" + device).c_str()); return -1; }\n    if (ioctl(fd, I2C_SLAVE, address) < 0){ perror(\"GraphLang I2C set address\"); close(fd); return -1; }\n    return fd;\n}\nstatic bool graphlangI2cWrite(int fd, const std::vector<int>& data){\n    if (fd < 0) return false;\n    std::vector<uint8_t> bytes;\n    for (int value : data) bytes.push_back((uint8_t)(value & 0xFF));\n    return write(fd, bytes.data(), bytes.size()) == (ssize_t)bytes.size();\n}\nstatic std::vector<int> graphlangI2cRead(int fd, int count){\n    std::vector<int> result;\n    if (fd < 0 || count <= 0) return result;\n    std::vector<uint8_t> bytes(count, 0);\n    ssize_t received = read(fd, bytes.data(), bytes.size());\n    for (ssize_t i = 0; i < received; i++) result.push_back(bytes[i]);\n    return result;\n}\nstatic bool graphlangI2cWriteReg(int fd, int reg, int value){\n    return graphlangI2cWrite(fd, std::vector<int>{reg, value});\n}\nstatic int graphlangI2cReadReg(int fd, int reg){\n    if (!graphlangI2cWrite(fd, std::vector<int>{reg})) return -1;\n    std::vector<int> result = graphlangI2cRead(fd, 1);\n    return result.empty() ? -1 : result[0];\n}\nstatic void graphlangI2cClose(int fd){\n    if (fd >= 0) close(fd);\n}\n",
    raspiPythonHelper: "# GraphLang HwRaspiZero I2C helpers - Linux i2c-dev by fcntl.ioctl, no external module (smbus not needed)\n_GRAPHLANG_I2C_SLAVE = 0x0703\n\ndef graphlang_i2c_open(device, address):\n    try:\n        fd = os.open(device, os.O_RDWR)\n    except OSError as e:\n        print(\"GraphLang I2C open\", device, e, file=sys.stderr)\n        return -1\n    try:\n        fcntl.ioctl(fd, _GRAPHLANG_I2C_SLAVE, int(address))\n    except OSError as e:\n        print(\"GraphLang I2C set address\", address, e, file=sys.stderr)\n        os.close(fd)\n        return -1\n    return fd\n\ndef graphlang_i2c_write(fd, data):\n    if fd is None or fd < 0:\n        return False\n    payload = bytes([int(v) & 0xFF for v in data])\n    try:\n        return os.write(fd, payload) == len(payload)\n    except OSError as e:\n        print(\"GraphLang I2C write\", e, file=sys.stderr)\n        return False\n\ndef graphlang_i2c_read(fd, count):\n    if fd is None or fd < 0 or count <= 0:\n        return []\n    try:\n        return list(os.read(fd, int(count)))\n    except OSError as e:\n        print(\"GraphLang I2C read\", e, file=sys.stderr)\n        return []\n\ndef graphlang_i2c_write_reg(fd, reg, value):\n    return graphlang_i2c_write(fd, [reg, value])\n\ndef graphlang_i2c_read_reg(fd, reg):\n    if not graphlang_i2c_write(fd, [reg]):\n        return -1\n    result = graphlang_i2c_read(fd, 1)\n    return result[0] if len(result) > 0 else -1\n\ndef graphlang_i2c_close(fd):\n    if fd is not None and fd >= 0:\n        os.close(fd)\n",

});
