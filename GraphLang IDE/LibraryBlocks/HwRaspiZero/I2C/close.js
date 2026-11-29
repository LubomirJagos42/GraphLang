/**
 *  @author LuboJ
 *  @description close(fd)
 *  Closes I2C device handle.
 *  C++: graphlangI2cClose({fd})
 *  python: graphlang_i2c_close({fd})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} fd - input port, I2C device handle from I2C.open.
 */
HwRaspiZero.I2C.close = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.I2C.close",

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
        shape = this.canvas.paper.path('M0,44L20,44');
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
        shape = this.canvas.paper.text(0,0,"close");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"close","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>close(fd)</b> - HwRaspiZero.I2C.close<br/>Closes I2C device handle.<ul><li><i>fd</i> - I2C device handle from I2C.open.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["fd"],
    raspiOptionalInputs: [],
    raspiOutput: null,
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "graphlangI2cClose({fd})", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_i2c_close({fd})", "requires": []}],
    raspiCppImports: ["#include <linux/i2c-dev.h>", "#include <sys/ioctl.h>", "#include <fcntl.h>", "#include <unistd.h>", "#include <vector>", "#include <string>", "#include <cstdint>", "#include <cstdio>"],
    raspiPythonImports: ["import os", "import sys", "import fcntl"],
    raspiCppHelper: "//GraphLang HwRaspiZero I2C helpers - Linux i2c-dev (/dev/i2c-1), no external library\nstatic int graphlangI2cOpen(const std::string& device, int address){\n    int fd = open(device.c_str(), O_RDWR | O_CLOEXEC);\n    if (fd < 0){ perror((\"GraphLang I2C open \" + device).c_str()); return -1; }\n    if (ioctl(fd, I2C_SLAVE, address) < 0){ perror(\"GraphLang I2C set address\"); close(fd); return -1; }\n    return fd;\n}\nstatic bool graphlangI2cWrite(int fd, const std::vector<int>& data){\n    if (fd < 0) return false;\n    std::vector<uint8_t> bytes;\n    for (int value : data) bytes.push_back((uint8_t)(value & 0xFF));\n    return write(fd, bytes.data(), bytes.size()) == (ssize_t)bytes.size();\n}\nstatic std::vector<int> graphlangI2cRead(int fd, int count){\n    std::vector<int> result;\n    if (fd < 0 || count <= 0) return result;\n    std::vector<uint8_t> bytes(count, 0);\n    ssize_t received = read(fd, bytes.data(), bytes.size());\n    for (ssize_t i = 0; i < received; i++) result.push_back(bytes[i]);\n    return result;\n}\nstatic bool graphlangI2cWriteReg(int fd, int reg, int value){\n    return graphlangI2cWrite(fd, std::vector<int>{reg, value});\n}\nstatic int graphlangI2cReadReg(int fd, int reg){\n    if (!graphlangI2cWrite(fd, std::vector<int>{reg})) return -1;\n    std::vector<int> result = graphlangI2cRead(fd, 1);\n    return result.empty() ? -1 : result[0];\n}\nstatic void graphlangI2cClose(int fd){\n    if (fd >= 0) close(fd);\n}\n",
    raspiPythonHelper: "# GraphLang HwRaspiZero I2C helpers - Linux i2c-dev by fcntl.ioctl, no external module (smbus not needed)\n_GRAPHLANG_I2C_SLAVE = 0x0703\n\ndef graphlang_i2c_open(device, address):\n    try:\n        fd = os.open(device, os.O_RDWR)\n    except OSError as e:\n        print(\"GraphLang I2C open\", device, e, file=sys.stderr)\n        return -1\n    try:\n        fcntl.ioctl(fd, _GRAPHLANG_I2C_SLAVE, int(address))\n    except OSError as e:\n        print(\"GraphLang I2C set address\", address, e, file=sys.stderr)\n        os.close(fd)\n        return -1\n    return fd\n\ndef graphlang_i2c_write(fd, data):\n    if fd is None or fd < 0:\n        return False\n    payload = bytes([int(v) & 0xFF for v in data])\n    try:\n        return os.write(fd, payload) == len(payload)\n    except OSError as e:\n        print(\"GraphLang I2C write\", e, file=sys.stderr)\n        return False\n\ndef graphlang_i2c_read(fd, count):\n    if fd is None or fd < 0 or count <= 0:\n        return []\n    try:\n        return list(os.read(fd, int(count)))\n    except OSError as e:\n        print(\"GraphLang I2C read\", e, file=sys.stderr)\n        return []\n\ndef graphlang_i2c_write_reg(fd, reg, value):\n    return graphlang_i2c_write(fd, [reg, value])\n\ndef graphlang_i2c_read_reg(fd, reg):\n    if not graphlang_i2c_write(fd, [reg]):\n        return -1\n    result = graphlang_i2c_read(fd, 1)\n    return result[0] if len(result) > 0 else -1\n\ndef graphlang_i2c_close(fd):\n    if fd is not None and fd >= 0:\n        os.close(fd)\n",

});
