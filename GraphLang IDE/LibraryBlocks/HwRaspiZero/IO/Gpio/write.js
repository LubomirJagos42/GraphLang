/**
 *  @author LuboJ
 *  @description write(pin, value)
 *  Sets GPIO output pin to HIGH (true) or LOW (false), pin is switched to output when needed.
 *  C++: graphlangGpioWrite({pin}, {value})
 *  python: graphlang_gpio_write({pin}, {value})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} pin - input port, BCM GPIO number.
 *  @param {bool} value - input port, true = 3.3V, false = 0V.
 *  @returns {bool} ok - output port, True when written.
 */
HwRaspiZero.IO.Gpio.write = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.IO.Gpio.write",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // pin
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("pin");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "BCM GPIO number.";
        // value
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("value");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "bool";
        port.userData.connectionMandatory = true;
        port.userData.docString = "true = 3.3V, false = 0V.";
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
        port.userData.docString = "True when written.";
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
        shape = this.canvas.paper.path('M38,17L62,17L62,41L38,41Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Rectangle");
        // Line
        shape = this.canvas.paper.path('M33,21L38,21');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M62,21L67,21');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M33,29L38,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M62,29L67,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M33,37L38,37');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M62,37L67,37');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,"out");
        shape.attr({"x":50,"y":29,"text-anchor":"middle","text":"out","font-size":9,"stroke":"none","fill":"#FFFFFF","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Line
        shape = this.canvas.paper.path('M66,27L70,27L70,21L73,21');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,"GPIO");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"GPIO","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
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

    docString: "<b>write(pin, value)</b> - HwRaspiZero.IO.Gpio.write<br/>Sets GPIO output pin to HIGH (true) or LOW (false), pin is switched to output when needed.<ul><li><i>pin</i> - BCM GPIO number.</li><li><i>value</i> - true = 3.3V, false = 0V.</li><li><i>ok</i> (output) - True when written.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["pin", "value"],
    raspiOptionalInputs: [],
    raspiOutput: "ok",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "graphlangGpioWrite({pin}, {value})", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_gpio_write({pin}, {value})", "requires": []}],
    raspiCppImports: ["#include <linux/gpio.h>", "#include <sys/ioctl.h>", "#include <fcntl.h>", "#include <unistd.h>", "#include <map>", "#include <string>", "#include <cstring>", "#include <cstdint>", "#include <cstdio>"],
    raspiPythonImports: ["import os", "import sys", "import struct", "import fcntl"],
    raspiCppHelper: "//GraphLang HwRaspiZero GPIO helpers - Linux GPIO character device (uAPI v2), no external library\nconst int GPIO_INPUT = 0;\nconst int GPIO_OUTPUT = 1;\nconst int GPIO_INPUT_PULLUP = 2;\nconst int GPIO_INPUT_PULLDOWN = 3;\nstatic std::string graphlangGpioChip = \"/dev/gpiochip0\";\nstatic std::map<int, int> graphlangGpioLineFd;\nstatic std::map<int, int> graphlangGpioLineMode;\nstatic bool graphlangGpioMode(int pin, int mode){\n    auto lineIt = graphlangGpioLineFd.find(pin);\n    if (lineIt != graphlangGpioLineFd.end()){ close(lineIt->second); graphlangGpioLineFd.erase(lineIt); }\n    int chipFd = open(graphlangGpioChip.c_str(), O_RDWR | O_CLOEXEC);\n    if (chipFd < 0){ perror((\"GraphLang GPIO open \" + graphlangGpioChip).c_str()); return false; }\n    struct gpio_v2_line_request request;\n    std::memset(&request, 0, sizeof(request));\n    request.offsets[0] = (unsigned int)pin;\n    request.num_lines = 1;\n    std::strncpy(request.consumer, \"graphlang\", sizeof(request.consumer) - 1);\n    uint64_t flags = (mode == GPIO_OUTPUT) ? GPIO_V2_LINE_FLAG_OUTPUT : GPIO_V2_LINE_FLAG_INPUT;\n    if (mode == GPIO_INPUT_PULLUP) flags |= GPIO_V2_LINE_FLAG_BIAS_PULL_UP;\n    if (mode == GPIO_INPUT_PULLDOWN) flags |= GPIO_V2_LINE_FLAG_BIAS_PULL_DOWN;\n    request.config.flags = flags;\n    int result = ioctl(chipFd, GPIO_V2_GET_LINE_IOCTL, &request);\n    close(chipFd);\n    if (result < 0){ perror((\"GraphLang GPIO request line \" + std::to_string(pin)).c_str()); return false; }\n    graphlangGpioLineFd[pin] = request.fd;\n    graphlangGpioLineMode[pin] = mode;\n    return true;\n}\nstatic bool graphlangGpioWrite(int pin, bool value){\n    if (graphlangGpioLineFd.count(pin) == 0 || graphlangGpioLineMode[pin] != GPIO_OUTPUT){\n        if (!graphlangGpioMode(pin, GPIO_OUTPUT)) return false;\n    }\n    struct gpio_v2_line_values values;\n    values.mask = 1;\n    values.bits = value ? 1 : 0;\n    return ioctl(graphlangGpioLineFd[pin], GPIO_V2_LINE_SET_VALUES_IOCTL, &values) >= 0;\n}\nstatic bool graphlangGpioRead(int pin){\n    if (graphlangGpioLineFd.count(pin) == 0){\n        if (!graphlangGpioMode(pin, GPIO_INPUT)) return false;\n    }\n    struct gpio_v2_line_values values;\n    values.mask = 1;\n    values.bits = 0;\n    if (ioctl(graphlangGpioLineFd[pin], GPIO_V2_LINE_GET_VALUES_IOCTL, &values) < 0){ perror(\"GraphLang GPIO read\"); return false; }\n    return (values.bits & 1) != 0;\n}\n",
    raspiPythonHelper: "# GraphLang HwRaspiZero GPIO helpers - Linux GPIO character device (uAPI v2) by fcntl.ioctl, no external module\nGPIO_INPUT = 0\nGPIO_OUTPUT = 1\nGPIO_INPUT_PULLUP = 2\nGPIO_INPUT_PULLDOWN = 3\ngraphlang_gpio_chip = \"/dev/gpiochip0\"\n_graphlang_gpio_line_fd = {}\n_graphlang_gpio_line_mode = {}\n_GRAPHLANG_GPIO_V2_GET_LINE_IOCTL = 0xC250B407          # _IOWR(0xB4, 0x07, struct gpio_v2_line_request), 592 bytes\n_GRAPHLANG_GPIO_V2_LINE_GET_VALUES_IOCTL = 0xC010B40E   # _IOWR(0xB4, 0x0E, struct gpio_v2_line_values)\n_GRAPHLANG_GPIO_V2_LINE_SET_VALUES_IOCTL = 0xC010B40F   # _IOWR(0xB4, 0x0F, struct gpio_v2_line_values)\n\ndef graphlang_gpio_mode(pin, mode):\n    if pin in _graphlang_gpio_line_fd:\n        os.close(_graphlang_gpio_line_fd.pop(pin))\n    flags = (1 << 3) if mode == GPIO_OUTPUT else (1 << 2)      # OUTPUT / INPUT\n    if mode == GPIO_INPUT_PULLUP:\n        flags |= 1 << 8\n    if mode == GPIO_INPUT_PULLDOWN:\n        flags |= 1 << 9\n    request = bytearray(592)\n    struct.pack_into(\"<I\", request, 0, int(pin))               # offsets[0]\n    request[256:256 + 9] = b\"graphlang\"                         # consumer\n    struct.pack_into(\"<Q\", request, 288, flags)                # config.flags\n    struct.pack_into(\"<I\", request, 560, 1)                    # num_lines\n    try:\n        chip_fd = os.open(graphlang_gpio_chip, os.O_RDWR)\n    except OSError as e:\n        print(\"GraphLang GPIO open\", graphlang_gpio_chip, e, file=sys.stderr)\n        return False\n    try:\n        fcntl.ioctl(chip_fd, _GRAPHLANG_GPIO_V2_GET_LINE_IOCTL, request)\n    except OSError as e:\n        print(\"GraphLang GPIO request line\", pin, e, file=sys.stderr)\n        return False\n    finally:\n        os.close(chip_fd)\n    _graphlang_gpio_line_fd[pin] = struct.unpack_from(\"<i\", request, 588)[0]\n    _graphlang_gpio_line_mode[pin] = mode\n    return True\n\ndef graphlang_gpio_write(pin, value):\n    if _graphlang_gpio_line_mode.get(pin) != GPIO_OUTPUT or pin not in _graphlang_gpio_line_fd:\n        if not graphlang_gpio_mode(pin, GPIO_OUTPUT):\n            return False\n    values = bytearray(struct.pack(\"<QQ\", 1 if value else 0, 1))\n    try:\n        fcntl.ioctl(_graphlang_gpio_line_fd[pin], _GRAPHLANG_GPIO_V2_LINE_SET_VALUES_IOCTL, values)\n    except OSError as e:\n        print(\"GraphLang GPIO write\", pin, e, file=sys.stderr)\n        return False\n    return True\n\ndef graphlang_gpio_read(pin):\n    if pin not in _graphlang_gpio_line_fd:\n        if not graphlang_gpio_mode(pin, GPIO_INPUT):\n            return False\n    values = bytearray(struct.pack(\"<QQ\", 0, 1))\n    try:\n        fcntl.ioctl(_graphlang_gpio_line_fd[pin], _GRAPHLANG_GPIO_V2_LINE_GET_VALUES_IOCTL, values)\n    except OSError as e:\n        print(\"GraphLang GPIO read\", pin, e, file=sys.stderr)\n        return False\n    return (struct.unpack_from(\"<Q\", values, 0)[0] & 1) != 0\n",

});
