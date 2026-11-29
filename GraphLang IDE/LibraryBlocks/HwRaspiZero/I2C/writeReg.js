/**
 *  @author LuboJ
 *  @description writeReg(fd, reg, value)
 *  Writes one byte value into slave register (sends 2 bytes: reg, value).
 *  C++: graphlangI2cWriteReg({fd}, {reg}, {value})
 *  python: graphlang_i2c_write_reg({fd}, {reg}, {value})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} fd - input port, I2C device handle from I2C.open.
 *  @param {int} reg - input port, Register address.
 *  @param {int} value - input port, Byte value 0..255.
 *  @returns {bool} ok - output port, True when written.
 */
HwRaspiZero.I2C.writeReg = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.I2C.writeReg",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // fd
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 20.000000));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("fd");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "I2C device handle from I2C.open.";
        // reg
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 40.000000));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("reg");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Register address.";
        // value
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 60.000000));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("value");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Byte value 0..255.";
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
        // ok
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 20.000000));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("ok");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "bool";
        port.userData.docString = "True when written.";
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
        shape = this.canvas.paper.text(0,0,"writeReg");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"writeReg","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>writeReg(fd, reg, value)</b> - HwRaspiZero.I2C.writeReg<br/>Writes one byte value into slave register (sends 2 bytes: reg, value).<ul><li><i>fd</i> - I2C device handle from I2C.open.</li><li><i>reg</i> - Register address.</li><li><i>value</i> - Byte value 0..255.</li><li><i>ok</i> (output) - True when written.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["fd", "reg", "value"],
    raspiOptionalInputs: [],
    raspiOutput: "ok",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "graphlangI2cWriteReg({fd}, {reg}, {value})", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_i2c_write_reg({fd}, {reg}, {value})", "requires": []}],
    raspiCppImports: ["#include <linux/i2c-dev.h>", "#include <sys/ioctl.h>", "#include <fcntl.h>", "#include <unistd.h>", "#include <vector>", "#include <string>", "#include <cstdint>", "#include <cstdio>"],
    raspiPythonImports: ["import os", "import sys", "import fcntl"],
    raspiCppHelper: "//GraphLang HwRaspiZero I2C helpers - Linux i2c-dev (/dev/i2c-1), no external library\nstatic int graphlangI2cOpen(const std::string& device, int address){\n    int fd = open(device.c_str(), O_RDWR | O_CLOEXEC);\n    if (fd < 0){ perror((\"GraphLang I2C open \" + device).c_str()); return -1; }\n    if (ioctl(fd, I2C_SLAVE, address) < 0){ perror(\"GraphLang I2C set address\"); close(fd); return -1; }\n    return fd;\n}\nstatic bool graphlangI2cWrite(int fd, const std::vector<int>& data){\n    if (fd < 0) return false;\n    std::vector<uint8_t> bytes;\n    for (int value : data) bytes.push_back((uint8_t)(value & 0xFF));\n    return write(fd, bytes.data(), bytes.size()) == (ssize_t)bytes.size();\n}\nstatic std::vector<int> graphlangI2cRead(int fd, int count){\n    std::vector<int> result;\n    if (fd < 0 || count <= 0) return result;\n    std::vector<uint8_t> bytes(count, 0);\n    ssize_t received = read(fd, bytes.data(), bytes.size());\n    for (ssize_t i = 0; i < received; i++) result.push_back(bytes[i]);\n    return result;\n}\nstatic bool graphlangI2cWriteReg(int fd, int reg, int value){\n    return graphlangI2cWrite(fd, std::vector<int>{reg, value});\n}\nstatic int graphlangI2cReadReg(int fd, int reg){\n    if (!graphlangI2cWrite(fd, std::vector<int>{reg})) return -1;\n    std::vector<int> result = graphlangI2cRead(fd, 1);\n    return result.empty() ? -1 : result[0];\n}\nstatic void graphlangI2cClose(int fd){\n    if (fd >= 0) close(fd);\n}\n",
    raspiPythonHelper: "# GraphLang HwRaspiZero I2C helpers - Linux i2c-dev by fcntl.ioctl, no external module (smbus not needed)\n_GRAPHLANG_I2C_SLAVE = 0x0703\n\ndef graphlang_i2c_open(device, address):\n    try:\n        fd = os.open(device, os.O_RDWR)\n    except OSError as e:\n        print(\"GraphLang I2C open\", device, e, file=sys.stderr)\n        return -1\n    try:\n        fcntl.ioctl(fd, _GRAPHLANG_I2C_SLAVE, int(address))\n    except OSError as e:\n        print(\"GraphLang I2C set address\", address, e, file=sys.stderr)\n        os.close(fd)\n        return -1\n    return fd\n\ndef graphlang_i2c_write(fd, data):\n    if fd is None or fd < 0:\n        return False\n    payload = bytes([int(v) & 0xFF for v in data])\n    try:\n        return os.write(fd, payload) == len(payload)\n    except OSError as e:\n        print(\"GraphLang I2C write\", e, file=sys.stderr)\n        return False\n\ndef graphlang_i2c_read(fd, count):\n    if fd is None or fd < 0 or count <= 0:\n        return []\n    try:\n        return list(os.read(fd, int(count)))\n    except OSError as e:\n        print(\"GraphLang I2C read\", e, file=sys.stderr)\n        return []\n\ndef graphlang_i2c_write_reg(fd, reg, value):\n    return graphlang_i2c_write(fd, [reg, value])\n\ndef graphlang_i2c_read_reg(fd, reg):\n    if not graphlang_i2c_write(fd, [reg]):\n        return -1\n    result = graphlang_i2c_read(fd, 1)\n    return result[0] if len(result) > 0 else -1\n\ndef graphlang_i2c_close(fd):\n    if fd is not None and fd >= 0:\n        os.close(fd)\n",

});
