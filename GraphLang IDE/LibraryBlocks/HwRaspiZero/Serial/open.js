/**
 *  @author LuboJ
 *  @description open(device, baud)
 *  Opens serial port (UART) in raw mode 8N1, ie. "/dev/serial0" (GPIO14 TX, GPIO15 RX) or "/dev/ttyUSB0". Returns -1 on error.
 *  C++: graphlangSerialOpen({device}, {baud})
 *  python: graphlang_serial_open({device}, {baud})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} device - input port, Device path, ie. "/dev/serial0".
 *  @param {int} baud - input port, Baud rate, ie. 9600, 115200.
 *  @returns {int} fd - output port, Port handle, -1 on error.
 */
HwRaspiZero.Serial.open = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.Serial.open",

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
        port.userData.docString = "Device path, ie. \"/dev/serial0\".";
        // baud
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("baud");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Baud rate, ie. 9600, 115200.";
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
        port.userData.docString = "Port handle, -1 on error.";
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

        // Label
        shape = this.canvas.paper.text(0,0,"TX");
        shape.attr({"x":37,"y":22,"text-anchor":"middle","text":"TX","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Line
        shape = this.canvas.paper.path('M45,22L66,22');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M62,18L66,22L62,26');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,"RX");
        shape.attr({"x":37,"y":36,"text-anchor":"middle","text":"RX","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Line
        shape = this.canvas.paper.path('M45,36L66,36');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M49,32L45,36L49,40');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,"Serial");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Serial","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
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

    docString: "<b>open(device, baud)</b> - HwRaspiZero.Serial.open<br/>Opens serial port (UART) in raw mode 8N1, ie. \"/dev/serial0\" (GPIO14 TX, GPIO15 RX) or \"/dev/ttyUSB0\". Returns -1 on error.<ul><li><i>device</i> - Device path, ie. \"/dev/serial0\".</li><li><i>baud</i> - Baud rate, ie. 9600, 115200.</li><li><i>fd</i> (output) - Port handle, -1 on error.</li></ul><i>Tip:</i> Enable UART by raspi-config (Interface Options &gt; Serial Port, login shell off, hardware on).<br/><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["device", "baud"],
    raspiOptionalInputs: [],
    raspiOutput: "fd",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "graphlangSerialOpen({device}, {baud})", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_serial_open({device}, {baud})", "requires": []}],
    raspiCppImports: ["#include <termios.h>", "#include <fcntl.h>", "#include <unistd.h>", "#include <poll.h>", "#include <chrono>", "#include <string>", "#include <cstdio>"],
    raspiPythonImports: ["import os", "import sys", "import tty", "import termios", "import select", "import time"],
    raspiCppHelper: "//GraphLang HwRaspiZero serial port (UART) helpers - Linux termios, no external library\nstatic speed_t graphlangSerialSpeed(int baud){\n    switch (baud){\n        case 1200: return B1200;     case 2400: return B2400;     case 4800: return B4800;\n        case 9600: return B9600;     case 19200: return B19200;   case 38400: return B38400;\n        case 57600: return B57600;   case 115200: return B115200; case 230400: return B230400;\n        case 460800: return B460800; case 921600: return B921600;\n        default: fprintf(stderr, \"GraphLang Serial unsupported baud %d, using 9600\\n\", baud); return B9600;\n    }\n}\nstatic int graphlangSerialOpen(const std::string& device, int baud){\n    int fd = open(device.c_str(), O_RDWR | O_NOCTTY | O_CLOEXEC);\n    if (fd < 0){ perror((\"GraphLang Serial open \" + device).c_str()); return -1; }\n    struct termios tty;\n    if (tcgetattr(fd, &tty) != 0){ perror(\"GraphLang Serial tcgetattr\"); close(fd); return -1; }\n    cfmakeraw(&tty);\n    cfsetispeed(&tty, graphlangSerialSpeed(baud));\n    cfsetospeed(&tty, graphlangSerialSpeed(baud));\n    tty.c_cflag |= (CLOCAL | CREAD);\n    tty.c_cc[VMIN] = 0;\n    tty.c_cc[VTIME] = 0;\n    if (tcsetattr(fd, TCSANOW, &tty) != 0){ perror(\"GraphLang Serial tcsetattr\"); close(fd); return -1; }\n    tcflush(fd, TCIOFLUSH);\n    return fd;\n}\nstatic int graphlangSerialWrite(int fd, const std::string& text){\n    if (fd < 0) return -1;\n    int written = (int)write(fd, text.data(), text.size());\n    tcdrain(fd);\n    return written;\n}\nstatic std::string graphlangSerialRead(int fd, int maxBytes, int timeoutMs, bool untilNewLine){\n    std::string result;\n    if (fd < 0) return result;\n    auto startTime = std::chrono::steady_clock::now();\n    while ((int)result.size() < maxBytes){\n        int elapsedMs = (int)std::chrono::duration_cast<std::chrono::milliseconds>(std::chrono::steady_clock::now() - startTime).count();\n        if (elapsedMs >= timeoutMs) break;\n        struct pollfd pollItem = {fd, POLLIN, 0};\n        if (poll(&pollItem, 1, timeoutMs - elapsedMs) <= 0) break;\n        char c;\n        if (read(fd, &c, 1) != 1) break;\n        if (untilNewLine && c == '\\n') break;\n        if (untilNewLine && c == '\\r') continue;\n        result += c;\n    }\n    return result;\n}\nstatic void graphlangSerialClose(int fd){\n    if (fd >= 0) close(fd);\n}\n",
    raspiPythonHelper: "# GraphLang HwRaspiZero serial port (UART) helpers - termios, no external module (pyserial not needed)\ndef graphlang_serial_open(device, baud):\n    try:\n        fd = os.open(device, os.O_RDWR | os.O_NOCTTY)\n    except OSError as e:\n        print(\"GraphLang Serial open\", device, e, file=sys.stderr)\n        return -1\n    try:\n        tty.setraw(fd)\n        attrs = termios.tcgetattr(fd)\n        speed = getattr(termios, \"B%d\" % int(baud), None)\n        if speed is None:\n            print(\"GraphLang Serial unsupported baud\", baud, \"using 9600\", file=sys.stderr)\n            speed = termios.B9600\n        attrs[4] = speed\n        attrs[5] = speed\n        attrs[2] |= termios.CLOCAL | termios.CREAD\n        attrs[6][termios.VMIN] = 0\n        attrs[6][termios.VTIME] = 0\n        termios.tcsetattr(fd, termios.TCSANOW, attrs)\n        termios.tcflush(fd, termios.TCIOFLUSH)\n    except termios.error as e:\n        print(\"GraphLang Serial configure\", device, e, file=sys.stderr)\n        os.close(fd)\n        return -1\n    return fd\n\ndef graphlang_serial_write(fd, text):\n    if fd is None or fd < 0:\n        return -1\n    written = os.write(fd, str(text).encode())\n    termios.tcdrain(fd)\n    return written\n\ndef graphlang_serial_read(fd, max_bytes, timeout_ms, until_new_line):\n    result = \"\"\n    if fd is None or fd < 0:\n        return result\n    end_time = time.monotonic() + timeout_ms / 1000.0\n    while len(result) < max_bytes:\n        remaining = end_time - time.monotonic()\n        if remaining <= 0:\n            break\n        ready, _, _ = select.select([fd], [], [], remaining)\n        if not ready:\n            break\n        data = os.read(fd, 1)\n        if len(data) == 0:\n            break\n        c = data.decode(\"latin-1\")\n        if until_new_line and c == \"\\n\":\n            break\n        if until_new_line and c == \"\\r\":\n            continue\n        result += c\n    return result\n\ndef graphlang_serial_close(fd):\n    if fd is not None and fd >= 0:\n        os.close(fd)\n",

});
