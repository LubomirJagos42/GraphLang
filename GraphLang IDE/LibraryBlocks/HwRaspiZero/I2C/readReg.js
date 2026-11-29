/**
 *  @author LuboJ
 *  @description readReg(fd, reg)
 *  Reads one byte from slave register (writes reg, then reads 1 byte). Returns -1 on error.
 *  C++: graphlangI2cReadReg({fd}, {reg})
 *  python: graphlang_i2c_read_reg({fd}, {reg})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} fd - input port, I2C device handle from I2C.open.
 *  @param {int} reg - input port, Register address.
 *  @returns {int} value - output port, Register value or -1.
 */
HwRaspiZero.I2C.readReg = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.I2C.readReg",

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
        // reg
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("reg");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Register address.";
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
        // value
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("value");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.docString = "Register value or -1.";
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
        shape = this.canvas.paper.text(0,0,"readReg");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"readReg","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>readReg(fd, reg)</b> - HwRaspiZero.I2C.readReg<br/>Reads one byte from slave register (writes reg, then reads 1 byte). Returns -1 on error.<ul><li><i>fd</i> - I2C device handle from I2C.open.</li><li><i>reg</i> - Register address.</li><li><i>value</i> (output) - Register value or -1.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["fd", "reg"],
    raspiOptionalInputs: [],
    raspiOutput: "value",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "graphlangI2cReadReg({fd}, {reg})", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_i2c_read_reg({fd}, {reg})", "requires": []}],
    raspiCppImports: ["#include <linux/i2c-dev.h>", "#include <sys/ioctl.h>", "#include <fcntl.h>", "#include <unistd.h>", "#include <vector>", "#include <string>", "#include <cstdint>", "#include <cstdio>"],
    raspiPythonImports: ["import os", "import sys", "import fcntl"],
    raspiCppHelper: "//GraphLang HwRaspiZero I2C helpers - Linux i2c-dev (/dev/i2c-1), no external library\nstatic int graphlangI2cOpen(const std::string& device, int address){\n    int fd = open(device.c_str(), O_RDWR | O_CLOEXEC);\n    if (fd < 0){ perror((\"GraphLang I2C open \" + device).c_str()); return -1; }\n    if (ioctl(fd, I2C_SLAVE, address) < 0){ perror(\"GraphLang I2C set address\"); close(fd); return -1; }\n    return fd;\n}\nstatic bool graphlangI2cWrite(int fd, const std::vector<int>& data){\n    if (fd < 0) return false;\n    std::vector<uint8_t> bytes;\n    for (int value : data) bytes.push_back((uint8_t)(value & 0xFF));\n    return write(fd, bytes.data(), bytes.size()) == (ssize_t)bytes.size();\n}\nstatic std::vector<int> graphlangI2cRead(int fd, int count){\n    std::vector<int> result;\n    if (fd < 0 || count <= 0) return result;\n    std::vector<uint8_t> bytes(count, 0);\n    ssize_t received = read(fd, bytes.data(), bytes.size());\n    for (ssize_t i = 0; i < received; i++) result.push_back(bytes[i]);\n    return result;\n}\nstatic bool graphlangI2cWriteReg(int fd, int reg, int value){\n    return graphlangI2cWrite(fd, std::vector<int>{reg, value});\n}\nstatic int graphlangI2cReadReg(int fd, int reg){\n    if (!graphlangI2cWrite(fd, std::vector<int>{reg})) return -1;\n    std::vector<int> result = graphlangI2cRead(fd, 1);\n    return result.empty() ? -1 : result[0];\n}\nstatic void graphlangI2cClose(int fd){\n    if (fd >= 0) close(fd);\n}\n",
    raspiPythonHelper: "# GraphLang HwRaspiZero I2C helpers - Linux i2c-dev by fcntl.ioctl, no external module (smbus not needed)\n_GRAPHLANG_I2C_SLAVE = 0x0703\n\ndef graphlang_i2c_open(device, address):\n    try:\n        fd = os.open(device, os.O_RDWR)\n    except OSError as e:\n        print(\"GraphLang I2C open\", device, e, file=sys.stderr)\n        return -1\n    try:\n        fcntl.ioctl(fd, _GRAPHLANG_I2C_SLAVE, int(address))\n    except OSError as e:\n        print(\"GraphLang I2C set address\", address, e, file=sys.stderr)\n        os.close(fd)\n        return -1\n    return fd\n\ndef graphlang_i2c_write(fd, data):\n    if fd is None or fd < 0:\n        return False\n    payload = bytes([int(v) & 0xFF for v in data])\n    try:\n        return os.write(fd, payload) == len(payload)\n    except OSError as e:\n        print(\"GraphLang I2C write\", e, file=sys.stderr)\n        return False\n\ndef graphlang_i2c_read(fd, count):\n    if fd is None or fd < 0 or count <= 0:\n        return []\n    try:\n        return list(os.read(fd, int(count)))\n    except OSError as e:\n        print(\"GraphLang I2C read\", e, file=sys.stderr)\n        return []\n\ndef graphlang_i2c_write_reg(fd, reg, value):\n    return graphlang_i2c_write(fd, [reg, value])\n\ndef graphlang_i2c_read_reg(fd, reg):\n    if not graphlang_i2c_write(fd, [reg]):\n        return -1\n    result = graphlang_i2c_read(fd, 1)\n    return result[0] if len(result) > 0 else -1\n\ndef graphlang_i2c_close(fd):\n    if fd is not None and fd >= 0:\n        os.close(fd)\n",

});
