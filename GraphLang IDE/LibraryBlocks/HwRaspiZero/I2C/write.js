/**
 *  @author LuboJ
 *  @description write(fd, data)
 *  Writes bytes (array of int 0..255) to I2C slave.
 *  C++: graphlangI2cWrite({fd}, {data})
 *  python: graphlang_i2c_write({fd}, {data})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} fd - input port, I2C device handle from I2C.open.
 *  @param {vector<int>} data - input port, Bytes to write.
 *  @returns {bool} ok - output port, True when all bytes were written.
 */
HwRaspiZero.I2C.write = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.I2C.write",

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
        port.userData.docString = "I2C device handle from I2C.open.";
        // data
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("data");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "vector<int>";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Bytes to write.";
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
        // ok
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("ok");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "bool";
        port.userData.docString = "True when all bytes were written.";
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
        shape = this.canvas.paper.text(0,0,"write");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"write","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>write(fd, data)</b> - HwRaspiZero.I2C.write<br/>Writes bytes (array of int 0..255) to I2C slave.<ul><li><i>fd</i> - I2C device handle from I2C.open.</li><li><i>data</i> - Bytes to write.</li><li><i>ok</i> (output) - True when all bytes were written.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["fd", "data"],
    raspiOptionalInputs: [],
    raspiOutput: "ok",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "graphlangI2cWrite({fd}, {data})", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_i2c_write({fd}, {data})", "requires": []}],
    raspiCppImports: ["#include <linux/i2c-dev.h>", "#include <sys/ioctl.h>", "#include <fcntl.h>", "#include <unistd.h>", "#include <vector>", "#include <string>", "#include <cstdint>", "#include <cstdio>"],
    raspiPythonImports: ["import os", "import sys", "import fcntl"],
    raspiCppHelper: "//GraphLang HwRaspiZero I2C helpers - Linux i2c-dev (/dev/i2c-1), no external library\nstatic int graphlangI2cOpen(const std::string& device, int address){\n    int fd = open(device.c_str(), O_RDWR | O_CLOEXEC);\n    if (fd < 0){ perror((\"GraphLang I2C open \" + device).c_str()); return -1; }\n    if (ioctl(fd, I2C_SLAVE, address) < 0){ perror(\"GraphLang I2C set address\"); close(fd); return -1; }\n    return fd;\n}\nstatic bool graphlangI2cWrite(int fd, const std::vector<int>& data){\n    if (fd < 0) return false;\n    std::vector<uint8_t> bytes;\n    for (int value : data) bytes.push_back((uint8_t)(value & 0xFF));\n    return write(fd, bytes.data(), bytes.size()) == (ssize_t)bytes.size();\n}\nstatic std::vector<int> graphlangI2cRead(int fd, int count){\n    std::vector<int> result;\n    if (fd < 0 || count <= 0) return result;\n    std::vector<uint8_t> bytes(count, 0);\n    ssize_t received = read(fd, bytes.data(), bytes.size());\n    for (ssize_t i = 0; i < received; i++) result.push_back(bytes[i]);\n    return result;\n}\nstatic bool graphlangI2cWriteReg(int fd, int reg, int value){\n    return graphlangI2cWrite(fd, std::vector<int>{reg, value});\n}\nstatic int graphlangI2cReadReg(int fd, int reg){\n    if (!graphlangI2cWrite(fd, std::vector<int>{reg})) return -1;\n    std::vector<int> result = graphlangI2cRead(fd, 1);\n    return result.empty() ? -1 : result[0];\n}\nstatic void graphlangI2cClose(int fd){\n    if (fd >= 0) close(fd);\n}\n",
    raspiPythonHelper: "# GraphLang HwRaspiZero I2C helpers - Linux i2c-dev by fcntl.ioctl, no external module (smbus not needed)\n_GRAPHLANG_I2C_SLAVE = 0x0703\n\ndef graphlang_i2c_open(device, address):\n    try:\n        fd = os.open(device, os.O_RDWR)\n    except OSError as e:\n        print(\"GraphLang I2C open\", device, e, file=sys.stderr)\n        return -1\n    try:\n        fcntl.ioctl(fd, _GRAPHLANG_I2C_SLAVE, int(address))\n    except OSError as e:\n        print(\"GraphLang I2C set address\", address, e, file=sys.stderr)\n        os.close(fd)\n        return -1\n    return fd\n\ndef graphlang_i2c_write(fd, data):\n    if fd is None or fd < 0:\n        return False\n    payload = bytes([int(v) & 0xFF for v in data])\n    try:\n        return os.write(fd, payload) == len(payload)\n    except OSError as e:\n        print(\"GraphLang I2C write\", e, file=sys.stderr)\n        return False\n\ndef graphlang_i2c_read(fd, count):\n    if fd is None or fd < 0 or count <= 0:\n        return []\n    try:\n        return list(os.read(fd, int(count)))\n    except OSError as e:\n        print(\"GraphLang I2C read\", e, file=sys.stderr)\n        return []\n\ndef graphlang_i2c_write_reg(fd, reg, value):\n    return graphlang_i2c_write(fd, [reg, value])\n\ndef graphlang_i2c_read_reg(fd, reg):\n    if not graphlang_i2c_write(fd, [reg]):\n        return -1\n    result = graphlang_i2c_read(fd, 1)\n    return result[0] if len(result) > 0 else -1\n\ndef graphlang_i2c_close(fd):\n    if fd is not None and fd >= 0:\n        os.close(fd)\n",

});
