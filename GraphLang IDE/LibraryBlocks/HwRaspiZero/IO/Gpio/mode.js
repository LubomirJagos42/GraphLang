/**
 *  @author LuboJ
 *  @description mode(pin, mode)
 *  Configures GPIO pin (BCM number, ie. 17 for header pin 11) as GPIO_INPUT (0), GPIO_OUTPUT (1), GPIO_INPUT_PULLUP (2) or GPIO_INPUT_PULLDOWN (3). Uses Linux GPIO character device /dev/gpiochip0.
 *  C++: graphlangGpioMode({pin}, {mode})
 *  python: graphlang_gpio_mode({pin}, {mode})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} pin - input port, BCM GPIO number.
 *  @param {int} mode - input port, Mode, use IO.Constants.GpioMode.
 *  @returns {bool} ok - output port, True when pin was configured.
 */
HwRaspiZero.IO.Gpio.mode = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.IO.Gpio.mode",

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
        // mode
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("mode");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Mode, use IO.Constants.GpioMode.";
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
        port.userData.docString = "True when pin was configured.";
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
        shape = this.canvas.paper.text(0,0,"cfg");
        shape.attr({"x":50,"y":29,"text-anchor":"middle","text":"cfg","font-size":9,"stroke":"none","fill":"#FFFFFF","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"GPIO");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"GPIO","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"mode");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"mode","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>mode(pin, mode)</b> - HwRaspiZero.IO.Gpio.mode<br/>Configures GPIO pin (BCM number, ie. 17 for header pin 11) as GPIO_INPUT (0), GPIO_OUTPUT (1), GPIO_INPUT_PULLUP (2) or GPIO_INPUT_PULLDOWN (3). Uses Linux GPIO character device /dev/gpiochip0.<ul><li><i>pin</i> - BCM GPIO number.</li><li><i>mode</i> - Mode, use IO.Constants.GpioMode.</li><li><i>ok</i> (output) - True when pin was configured.</li></ul><i>Tip:</i> Gpio.write and Gpio.read configure pin automatically (output / input), mode is needed for pull-up or pull-down. User must be in group gpio.<br/><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["pin", "mode"],
    raspiOptionalInputs: [],
    raspiOutput: "ok",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "graphlangGpioMode({pin}, {mode})", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_gpio_mode({pin}, {mode})", "requires": []}],
    raspiCppImports: ["#include <linux/gpio.h>", "#include <sys/ioctl.h>", "#include <fcntl.h>", "#include <unistd.h>", "#include <map>", "#include <string>", "#include <cstring>", "#include <cstdint>", "#include <cstdio>"],
    raspiPythonImports: ["import os", "import sys", "import struct", "import fcntl"],
    raspiCppHelper: "//GraphLang HwRaspiZero GPIO helpers - Linux GPIO character device (uAPI v2), no external library\nconst int GPIO_INPUT = 0;\nconst int GPIO_OUTPUT = 1;\nconst int GPIO_INPUT_PULLUP = 2;\nconst int GPIO_INPUT_PULLDOWN = 3;\nstatic std::string graphlangGpioChip = \"/dev/gpiochip0\";\nstatic std::map<int, int> graphlangGpioLineFd;\nstatic std::map<int, int> graphlangGpioLineMode;\nstatic bool graphlangGpioMode(int pin, int mode){\n    auto lineIt = graphlangGpioLineFd.find(pin);\n    if (lineIt != graphlangGpioLineFd.end()){ close(lineIt->second); graphlangGpioLineFd.erase(lineIt); }\n    int chipFd = open(graphlangGpioChip.c_str(), O_RDWR | O_CLOEXEC);\n    if (chipFd < 0){ perror((\"GraphLang GPIO open \" + graphlangGpioChip).c_str()); return false; }\n    struct gpio_v2_line_request request;\n    std::memset(&request, 0, sizeof(request));\n    request.offsets[0] = (unsigned int)pin;\n    request.num_lines = 1;\n    std::strncpy(request.consumer, \"graphlang\", sizeof(request.consumer) - 1);\n    uint64_t flags = (mode == GPIO_OUTPUT) ? GPIO_V2_LINE_FLAG_OUTPUT : GPIO_V2_LINE_FLAG_INPUT;\n    if (mode == GPIO_INPUT_PULLUP) flags |= GPIO_V2_LINE_FLAG_BIAS_PULL_UP;\n    if (mode == GPIO_INPUT_PULLDOWN) flags |= GPIO_V2_LINE_FLAG_BIAS_PULL_DOWN;\n    request.config.flags = flags;\n    int result = ioctl(chipFd, GPIO_V2_GET_LINE_IOCTL, &request);\n    close(chipFd);\n    if (result < 0){ perror((\"GraphLang GPIO request line \" + std::to_string(pin)).c_str()); return false; }\n    graphlangGpioLineFd[pin] = request.fd;\n    graphlangGpioLineMode[pin] = mode;\n    return true;\n}\nstatic bool graphlangGpioWrite(int pin, bool value){\n    if (graphlangGpioLineFd.count(pin) == 0 || graphlangGpioLineMode[pin] != GPIO_OUTPUT){\n        if (!graphlangGpioMode(pin, GPIO_OUTPUT)) return false;\n    }\n    struct gpio_v2_line_values values;\n    values.mask = 1;\n    values.bits = value ? 1 : 0;\n    return ioctl(graphlangGpioLineFd[pin], GPIO_V2_LINE_SET_VALUES_IOCTL, &values) >= 0;\n}\nstatic bool graphlangGpioRead(int pin){\n    if (graphlangGpioLineFd.count(pin) == 0){\n        if (!graphlangGpioMode(pin, GPIO_INPUT)) return false;\n    }\n    struct gpio_v2_line_values values;\n    values.mask = 1;\n    values.bits = 0;\n    if (ioctl(graphlangGpioLineFd[pin], GPIO_V2_LINE_GET_VALUES_IOCTL, &values) < 0){ perror(\"GraphLang GPIO read\"); return false; }\n    return (values.bits & 1) != 0;\n}\n",
    raspiPythonHelper: "# GraphLang HwRaspiZero GPIO helpers - Linux GPIO character device (uAPI v2) by fcntl.ioctl, no external module\nGPIO_INPUT = 0\nGPIO_OUTPUT = 1\nGPIO_INPUT_PULLUP = 2\nGPIO_INPUT_PULLDOWN = 3\ngraphlang_gpio_chip = \"/dev/gpiochip0\"\n_graphlang_gpio_line_fd = {}\n_graphlang_gpio_line_mode = {}\n_GRAPHLANG_GPIO_V2_GET_LINE_IOCTL = 0xC250B407          # _IOWR(0xB4, 0x07, struct gpio_v2_line_request), 592 bytes\n_GRAPHLANG_GPIO_V2_LINE_GET_VALUES_IOCTL = 0xC010B40E   # _IOWR(0xB4, 0x0E, struct gpio_v2_line_values)\n_GRAPHLANG_GPIO_V2_LINE_SET_VALUES_IOCTL = 0xC010B40F   # _IOWR(0xB4, 0x0F, struct gpio_v2_line_values)\n\ndef graphlang_gpio_mode(pin, mode):\n    if pin in _graphlang_gpio_line_fd:\n        os.close(_graphlang_gpio_line_fd.pop(pin))\n    flags = (1 << 3) if mode == GPIO_OUTPUT else (1 << 2)      # OUTPUT / INPUT\n    if mode == GPIO_INPUT_PULLUP:\n        flags |= 1 << 8\n    if mode == GPIO_INPUT_PULLDOWN:\n        flags |= 1 << 9\n    request = bytearray(592)\n    struct.pack_into(\"<I\", request, 0, int(pin))               # offsets[0]\n    request[256:256 + 9] = b\"graphlang\"                         # consumer\n    struct.pack_into(\"<Q\", request, 288, flags)                # config.flags\n    struct.pack_into(\"<I\", request, 560, 1)                    # num_lines\n    try:\n        chip_fd = os.open(graphlang_gpio_chip, os.O_RDWR)\n    except OSError as e:\n        print(\"GraphLang GPIO open\", graphlang_gpio_chip, e, file=sys.stderr)\n        return False\n    try:\n        fcntl.ioctl(chip_fd, _GRAPHLANG_GPIO_V2_GET_LINE_IOCTL, request)\n    except OSError as e:\n        print(\"GraphLang GPIO request line\", pin, e, file=sys.stderr)\n        return False\n    finally:\n        os.close(chip_fd)\n    _graphlang_gpio_line_fd[pin] = struct.unpack_from(\"<i\", request, 588)[0]\n    _graphlang_gpio_line_mode[pin] = mode\n    return True\n\ndef graphlang_gpio_write(pin, value):\n    if _graphlang_gpio_line_mode.get(pin) != GPIO_OUTPUT or pin not in _graphlang_gpio_line_fd:\n        if not graphlang_gpio_mode(pin, GPIO_OUTPUT):\n            return False\n    values = bytearray(struct.pack(\"<QQ\", 1 if value else 0, 1))\n    try:\n        fcntl.ioctl(_graphlang_gpio_line_fd[pin], _GRAPHLANG_GPIO_V2_LINE_SET_VALUES_IOCTL, values)\n    except OSError as e:\n        print(\"GraphLang GPIO write\", pin, e, file=sys.stderr)\n        return False\n    return True\n\ndef graphlang_gpio_read(pin):\n    if pin not in _graphlang_gpio_line_fd:\n        if not graphlang_gpio_mode(pin, GPIO_INPUT):\n            return False\n    values = bytearray(struct.pack(\"<QQ\", 0, 1))\n    try:\n        fcntl.ioctl(_graphlang_gpio_line_fd[pin], _GRAPHLANG_GPIO_V2_LINE_GET_VALUES_IOCTL, values)\n    except OSError as e:\n        print(\"GraphLang GPIO read\", pin, e, file=sys.stderr)\n        return False\n    return (struct.unpack_from(\"<Q\", values, 0)[0] & 1) != 0\n",

});
