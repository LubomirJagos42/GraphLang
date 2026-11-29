/**
 *  @author LuboJ
 *  @description read(pin)
 *  Reads GPIO input pin, pin is configured as input when it was not configured before.
 *  C++: graphlangGpioRead({pin})
 *  python: graphlang_gpio_read({pin})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} pin - input port, BCM GPIO number.
 *  @returns {bool} value - output port, true = HIGH, false = LOW.
 */
HwRaspiZero.IO.Gpio.read = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.IO.Gpio.read",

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
        port.userData.datatype = "bool";
        port.userData.docString = "true = HIGH, false = LOW.";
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
        shape = this.canvas.paper.text(0,0,"in");
        shape.attr({"x":50,"y":29,"text-anchor":"middle","text":"in","font-size":9,"stroke":"none","fill":"#FFFFFF","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"GPIO");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"GPIO","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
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

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOgAAACICAYAAADtXaciAAAQAElEQVR4AeydD5RN1R7HfwfTIxqSBjOaQRoqNFaWsvIy+VM88m8yXqkVEgnPn/WEQmF4yFoSnhkJLVSiMP4OYllltRKaQo3xyJg/z/+YSGuYOe98d/fcd+6dueeeO/fcc/+cX6t99z77z2/v/T3nc/c+e+9xqxD/xwqwAiGrAAMasreGG8YKEDGg/BSwAiGsAAMawjeHm8YKMKDBewa4ZlbAqwIMqFeJOAMrEDwFGNDgac81swJeFYhoQJOSkmR2ka+B16c8jDNENKBhfF+46YFVIGys2wLQ77//nthFngZhQ5kfDbUFoH7ow0VZgaAqwIAGVX6unBXQV4AB1deHU1mBoCoQgYAGVU+unBUwVQEG1FQ52RgrYK4CDKi5erI1VsBUBRhQU+VkY6yAuQowoObqaXNr3H2zFWBAzVbUB3vnzp2jd955h5o3b041atQQLjo6mp588knauHEj3bp1y8Ua8icmJop8an6t37BhQ3r99depsLDQpRwOadxzzz309NNP0/Xr113ScHHz5k1au3YtPfroo07b9erVo379+tF3331HsiwjG7sgKMCABkF0PPAZGRkE2N59911q06YNLV26lD7++GMaN24cXb58mV544QVKTk4uBxuae8cdd9CAAQNoyJAhTvfyyy9TTEwMrVy5kh577DH68ccfkdWry8nJofbt29PQoUMpKiqK3nvvPdGO4cOHCzjxZTFx4kQCxF6NcQbTFahiukU26FWBzZs30/jx46ldu3aUm5tLn376KQ0aNIj69u1L06dPF3DNmDGDjhw5QmlpaXT79m0Xm/Xr16c5c+bQkiVLnC49PZ2ys7MJ5QA4QMUXgUtBt4uzZ89S//79KT8/n9avX0/ffPMNAUy0Y9asWaJtaNeiRYsIkLq3w80cXwZAAQY0AKLqmSwoKKApU6aI0Q6jaFxcXLnsVatWpVGjRlHPnj3pypUrwpXLVEGEJEn03HPPEQDev3+/bjnAu2DBAjp16hShHahLkiQXq5g+44vgqaeeog8//JBg0yUDXwRcAeOABrwp9qhg586dAopXXnmF7r//fo+dBhwY1datWydg9pjRLQHlMAXGu6b7O6w2a15eHmVmZorpdZcuXbRJLuHatWvT2LFjxXso2gKwXTLwRUAVYEAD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",

    jsonDocument: [],

    docString: "<b>read(pin)</b> - HwRaspiZero.IO.Gpio.read<br/>Reads GPIO input pin, pin is configured as input when it was not configured before.<ul><li><i>pin</i> - BCM GPIO number.</li><li><i>value</i> (output) - true = HIGH, false = LOW.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["pin"],
    raspiOptionalInputs: [],
    raspiOutput: "value",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "graphlangGpioRead({pin})", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_gpio_read({pin})", "requires": []}],
    raspiCppImports: ["#include <linux/gpio.h>", "#include <sys/ioctl.h>", "#include <fcntl.h>", "#include <unistd.h>", "#include <map>", "#include <string>", "#include <cstring>", "#include <cstdint>", "#include <cstdio>"],
    raspiPythonImports: ["import os", "import sys", "import struct", "import fcntl"],
    raspiCppHelper: "//GraphLang HwRaspiZero GPIO helpers - Linux GPIO character device (uAPI v2), no external library\nconst int GPIO_INPUT = 0;\nconst int GPIO_OUTPUT = 1;\nconst int GPIO_INPUT_PULLUP = 2;\nconst int GPIO_INPUT_PULLDOWN = 3;\nstatic std::string graphlangGpioChip = \"/dev/gpiochip0\";\nstatic std::map<int, int> graphlangGpioLineFd;\nstatic std::map<int, int> graphlangGpioLineMode;\nstatic bool graphlangGpioMode(int pin, int mode){\n    auto lineIt = graphlangGpioLineFd.find(pin);\n    if (lineIt != graphlangGpioLineFd.end()){ close(lineIt->second); graphlangGpioLineFd.erase(lineIt); }\n    int chipFd = open(graphlangGpioChip.c_str(), O_RDWR | O_CLOEXEC);\n    if (chipFd < 0){ perror((\"GraphLang GPIO open \" + graphlangGpioChip).c_str()); return false; }\n    struct gpio_v2_line_request request;\n    std::memset(&request, 0, sizeof(request));\n    request.offsets[0] = (unsigned int)pin;\n    request.num_lines = 1;\n    std::strncpy(request.consumer, \"graphlang\", sizeof(request.consumer) - 1);\n    uint64_t flags = (mode == GPIO_OUTPUT) ? GPIO_V2_LINE_FLAG_OUTPUT : GPIO_V2_LINE_FLAG_INPUT;\n    if (mode == GPIO_INPUT_PULLUP) flags |= GPIO_V2_LINE_FLAG_BIAS_PULL_UP;\n    if (mode == GPIO_INPUT_PULLDOWN) flags |= GPIO_V2_LINE_FLAG_BIAS_PULL_DOWN;\n    request.config.flags = flags;\n    int result = ioctl(chipFd, GPIO_V2_GET_LINE_IOCTL, &request);\n    close(chipFd);\n    if (result < 0){ perror((\"GraphLang GPIO request line \" + std::to_string(pin)).c_str()); return false; }\n    graphlangGpioLineFd[pin] = request.fd;\n    graphlangGpioLineMode[pin] = mode;\n    return true;\n}\nstatic bool graphlangGpioWrite(int pin, bool value){\n    if (graphlangGpioLineFd.count(pin) == 0 || graphlangGpioLineMode[pin] != GPIO_OUTPUT){\n        if (!graphlangGpioMode(pin, GPIO_OUTPUT)) return false;\n    }\n    struct gpio_v2_line_values values;\n    values.mask = 1;\n    values.bits = value ? 1 : 0;\n    return ioctl(graphlangGpioLineFd[pin], GPIO_V2_LINE_SET_VALUES_IOCTL, &values) >= 0;\n}\nstatic bool graphlangGpioRead(int pin){\n    if (graphlangGpioLineFd.count(pin) == 0){\n        if (!graphlangGpioMode(pin, GPIO_INPUT)) return false;\n    }\n    struct gpio_v2_line_values values;\n    values.mask = 1;\n    values.bits = 0;\n    if (ioctl(graphlangGpioLineFd[pin], GPIO_V2_LINE_GET_VALUES_IOCTL, &values) < 0){ perror(\"GraphLang GPIO read\"); return false; }\n    return (values.bits & 1) != 0;\n}\n",
    raspiPythonHelper: "# GraphLang HwRaspiZero GPIO helpers - Linux GPIO character device (uAPI v2) by fcntl.ioctl, no external module\nGPIO_INPUT = 0\nGPIO_OUTPUT = 1\nGPIO_INPUT_PULLUP = 2\nGPIO_INPUT_PULLDOWN = 3\ngraphlang_gpio_chip = \"/dev/gpiochip0\"\n_graphlang_gpio_line_fd = {}\n_graphlang_gpio_line_mode = {}\n_GRAPHLANG_GPIO_V2_GET_LINE_IOCTL = 0xC250B407          # _IOWR(0xB4, 0x07, struct gpio_v2_line_request), 592 bytes\n_GRAPHLANG_GPIO_V2_LINE_GET_VALUES_IOCTL = 0xC010B40E   # _IOWR(0xB4, 0x0E, struct gpio_v2_line_values)\n_GRAPHLANG_GPIO_V2_LINE_SET_VALUES_IOCTL = 0xC010B40F   # _IOWR(0xB4, 0x0F, struct gpio_v2_line_values)\n\ndef graphlang_gpio_mode(pin, mode):\n    if pin in _graphlang_gpio_line_fd:\n        os.close(_graphlang_gpio_line_fd.pop(pin))\n    flags = (1 << 3) if mode == GPIO_OUTPUT else (1 << 2)      # OUTPUT / INPUT\n    if mode == GPIO_INPUT_PULLUP:\n        flags |= 1 << 8\n    if mode == GPIO_INPUT_PULLDOWN:\n        flags |= 1 << 9\n    request = bytearray(592)\n    struct.pack_into(\"<I\", request, 0, int(pin))               # offsets[0]\n    request[256:256 + 9] = b\"graphlang\"                         # consumer\n    struct.pack_into(\"<Q\", request, 288, flags)                # config.flags\n    struct.pack_into(\"<I\", request, 560, 1)                    # num_lines\n    try:\n        chip_fd = os.open(graphlang_gpio_chip, os.O_RDWR)\n    except OSError as e:\n        print(\"GraphLang GPIO open\", graphlang_gpio_chip, e, file=sys.stderr)\n        return False\n    try:\n        fcntl.ioctl(chip_fd, _GRAPHLANG_GPIO_V2_GET_LINE_IOCTL, request)\n    except OSError as e:\n        print(\"GraphLang GPIO request line\", pin, e, file=sys.stderr)\n        return False\n    finally:\n        os.close(chip_fd)\n    _graphlang_gpio_line_fd[pin] = struct.unpack_from(\"<i\", request, 588)[0]\n    _graphlang_gpio_line_mode[pin] = mode\n    return True\n\ndef graphlang_gpio_write(pin, value):\n    if _graphlang_gpio_line_mode.get(pin) != GPIO_OUTPUT or pin not in _graphlang_gpio_line_fd:\n        if not graphlang_gpio_mode(pin, GPIO_OUTPUT):\n            return False\n    values = bytearray(struct.pack(\"<QQ\", 1 if value else 0, 1))\n    try:\n        fcntl.ioctl(_graphlang_gpio_line_fd[pin], _GRAPHLANG_GPIO_V2_LINE_SET_VALUES_IOCTL, values)\n    except OSError as e:\n        print(\"GraphLang GPIO write\", pin, e, file=sys.stderr)\n        return False\n    return True\n\ndef graphlang_gpio_read(pin):\n    if pin not in _graphlang_gpio_line_fd:\n        if not graphlang_gpio_mode(pin, GPIO_INPUT):\n            return False\n    values = bytearray(struct.pack(\"<QQ\", 0, 1))\n    try:\n        fcntl.ioctl(_graphlang_gpio_line_fd[pin], _GRAPHLANG_GPIO_V2_LINE_GET_VALUES_IOCTL, values)\n    except OSError as e:\n        print(\"GraphLang GPIO read\", pin, e, file=sys.stderr)\n        return False\n    return (struct.unpack_from(\"<Q\", values, 0)[0] & 1) != 0\n",

});
