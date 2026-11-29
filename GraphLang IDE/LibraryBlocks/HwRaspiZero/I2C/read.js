/**
 *  @author LuboJ
 *  @description read(fd, count)
 *  Reads count bytes from I2C slave.
 *  C++: graphlangI2cRead({fd}, {count})
 *  python: graphlang_i2c_read({fd}, {count})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} fd - input port, I2C device handle from I2C.open.
 *  @param {int} count - input port, Count of bytes.
 *  @returns {vector<int>} data - output port, Received bytes (empty on error).
 */
HwRaspiZero.I2C.read = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.I2C.read",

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
        // count
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("count");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Count of bytes.";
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
        // data
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("data");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "vector<int>";
        port.userData.docString = "Received bytes (empty on error).";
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
        shape = this.canvas.paper.text(0,0,"read");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"read","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>read(fd, count)</b> - HwRaspiZero.I2C.read<br/>Reads count bytes from I2C slave.<ul><li><i>fd</i> - I2C device handle from I2C.open.</li><li><i>count</i> - Count of bytes.</li><li><i>data</i> (output) - Received bytes (empty on error).</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["fd", "count"],
    raspiOptionalInputs: [],
    raspiOutput: "data",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "graphlangI2cRead({fd}, {count})", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_i2c_read({fd}, {count})", "requires": []}],
    raspiCppImports: ["#include <linux/i2c-dev.h>", "#include <sys/ioctl.h>", "#include <fcntl.h>", "#include <unistd.h>", "#include <vector>", "#include <string>", "#include <cstdint>", "#include <cstdio>"],
    raspiPythonImports: ["import os", "import sys", "import fcntl"],
    raspiCppHelper: "//GraphLang HwRaspiZero I2C helpers - Linux i2c-dev (/dev/i2c-1), no external library\nstatic int graphlangI2cOpen(const std::string& device, int address){\n    int fd = open(device.c_str(), O_RDWR | O_CLOEXEC);\n    if (fd < 0){ perror((\"GraphLang I2C open \" + device).c_str()); return -1; }\n    if (ioctl(fd, I2C_SLAVE, address) < 0){ perror(\"GraphLang I2C set address\"); close(fd); return -1; }\n    return fd;\n}\nstatic bool graphlangI2cWrite(int fd, const std::vector<int>& data){\n    if (fd < 0) return false;\n    std::vector<uint8_t> bytes;\n    for (int value : data) bytes.push_back((uint8_t)(value & 0xFF));\n    return write(fd, bytes.data(), bytes.size()) == (ssize_t)bytes.size();\n}\nstatic std::vector<int> graphlangI2cRead(int fd, int count){\n    std::vector<int> result;\n    if (fd < 0 || count <= 0) return result;\n    std::vector<uint8_t> bytes(count, 0);\n    ssize_t received = read(fd, bytes.data(), bytes.size());\n    for (ssize_t i = 0; i < received; i++) result.push_back(bytes[i]);\n    return result;\n}\nstatic bool graphlangI2cWriteReg(int fd, int reg, int value){\n    return graphlangI2cWrite(fd, std::vector<int>{reg, value});\n}\nstatic int graphlangI2cReadReg(int fd, int reg){\n    if (!graphlangI2cWrite(fd, std::vector<int>{reg})) return -1;\n    std::vector<int> result = graphlangI2cRead(fd, 1);\n    return result.empty() ? -1 : result[0];\n}\nstatic void graphlangI2cClose(int fd){\n    if (fd >= 0) close(fd);\n}\n",
    raspiPythonHelper: "# GraphLang HwRaspiZero I2C helpers - Linux i2c-dev by fcntl.ioctl, no external module (smbus not needed)\n_GRAPHLANG_I2C_SLAVE = 0x0703\n\ndef graphlang_i2c_open(device, address):\n    try:\n        fd = os.open(device, os.O_RDWR)\n    except OSError as e:\n        print(\"GraphLang I2C open\", device, e, file=sys.stderr)\n        return -1\n    try:\n        fcntl.ioctl(fd, _GRAPHLANG_I2C_SLAVE, int(address))\n    except OSError as e:\n        print(\"GraphLang I2C set address\", address, e, file=sys.stderr)\n        os.close(fd)\n        return -1\n    return fd\n\ndef graphlang_i2c_write(fd, data):\n    if fd is None or fd < 0:\n        return False\n    payload = bytes([int(v) & 0xFF for v in data])\n    try:\n        return os.write(fd, payload) == len(payload)\n    except OSError as e:\n        print(\"GraphLang I2C write\", e, file=sys.stderr)\n        return False\n\ndef graphlang_i2c_read(fd, count):\n    if fd is None or fd < 0 or count <= 0:\n        return []\n    try:\n        return list(os.read(fd, int(count)))\n    except OSError as e:\n        print(\"GraphLang I2C read\", e, file=sys.stderr)\n        return []\n\ndef graphlang_i2c_write_reg(fd, reg, value):\n    return graphlang_i2c_write(fd, [reg, value])\n\ndef graphlang_i2c_read_reg(fd, reg):\n    if not graphlang_i2c_write(fd, [reg]):\n        return -1\n    result = graphlang_i2c_read(fd, 1)\n    return result[0] if len(result) > 0 else -1\n\ndef graphlang_i2c_close(fd):\n    if fd is not None and fd >= 0:\n        os.close(fd)\n",

});
