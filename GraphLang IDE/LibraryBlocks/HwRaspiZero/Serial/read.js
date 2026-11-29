/**
 *  @author LuboJ
 *  @description read(fd, maxBytes, timeoutMs)
 *  Reads up to maxBytes characters, stops earlier when timeout expires.
 *  C++: graphlangSerialRead({fd}, {maxBytes}, {timeoutMs}, false)
 *  python: graphlang_serial_read({fd}, {maxBytes}, {timeoutMs}, False)
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} fd - input port, Serial port handle from Serial.open.
 *  @param {int} maxBytes - input port, Maximum count of bytes.
 *  @param {int} timeoutMs - input port, Timeout in ms, unconnected = 1000.
 *  @returns {string} data - output port, Received bytes as string.
 */
HwRaspiZero.Serial.read = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.Serial.read",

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
        port.userData.docString = "Serial port handle from Serial.open.";
        // maxBytes
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 40.000000));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("maxBytes");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Maximum count of bytes.";
        // timeoutMs
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 60.000000));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("timeoutMs");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = false;
        port.userData.docString = "Timeout in ms, unconnected = 1000.";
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
        // data
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 20.000000));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("data");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.docString = "Received bytes as string.";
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

    docString: "<b>read(fd, maxBytes, timeoutMs)</b> - HwRaspiZero.Serial.read<br/>Reads up to maxBytes characters, stops earlier when timeout expires.<ul><li><i>fd</i> - Serial port handle from Serial.open.</li><li><i>maxBytes</i> - Maximum count of bytes.</li><li><i>timeoutMs</i> - Timeout in ms, unconnected = 1000.</li><li><i>data</i> (output) - Received bytes as string.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["fd", "maxBytes", "timeoutMs"],
    raspiOptionalInputs: ["timeoutMs"],
    raspiOutput: "data",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "graphlangSerialRead({fd}, {maxBytes}, {timeoutMs}, false)", "requires": ["timeoutMs"]}, {"code": "graphlangSerialRead({fd}, {maxBytes}, 1000, false)", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_serial_read({fd}, {maxBytes}, {timeoutMs}, False)", "requires": ["timeoutMs"]}, {"code": "graphlang_serial_read({fd}, {maxBytes}, 1000, False)", "requires": []}],
    raspiCppImports: ["#include <termios.h>", "#include <fcntl.h>", "#include <unistd.h>", "#include <poll.h>", "#include <chrono>", "#include <string>", "#include <cstdio>"],
    raspiPythonImports: ["import os", "import sys", "import tty", "import termios", "import select", "import time"],
    raspiCppHelper: "//GraphLang HwRaspiZero serial port (UART) helpers - Linux termios, no external library\nstatic speed_t graphlangSerialSpeed(int baud){\n    switch (baud){\n        case 1200: return B1200;     case 2400: return B2400;     case 4800: return B4800;\n        case 9600: return B9600;     case 19200: return B19200;   case 38400: return B38400;\n        case 57600: return B57600;   case 115200: return B115200; case 230400: return B230400;\n        case 460800: return B460800; case 921600: return B921600;\n        default: fprintf(stderr, \"GraphLang Serial unsupported baud %d, using 9600\\n\", baud); return B9600;\n    }\n}\nstatic int graphlangSerialOpen(const std::string& device, int baud){\n    int fd = open(device.c_str(), O_RDWR | O_NOCTTY | O_CLOEXEC);\n    if (fd < 0){ perror((\"GraphLang Serial open \" + device).c_str()); return -1; }\n    struct termios tty;\n    if (tcgetattr(fd, &tty) != 0){ perror(\"GraphLang Serial tcgetattr\"); close(fd); return -1; }\n    cfmakeraw(&tty);\n    cfsetispeed(&tty, graphlangSerialSpeed(baud));\n    cfsetospeed(&tty, graphlangSerialSpeed(baud));\n    tty.c_cflag |= (CLOCAL | CREAD);\n    tty.c_cc[VMIN] = 0;\n    tty.c_cc[VTIME] = 0;\n    if (tcsetattr(fd, TCSANOW, &tty) != 0){ perror(\"GraphLang Serial tcsetattr\"); close(fd); return -1; }\n    tcflush(fd, TCIOFLUSH);\n    return fd;\n}\nstatic int graphlangSerialWrite(int fd, const std::string& text){\n    if (fd < 0) return -1;\n    int written = (int)write(fd, text.data(), text.size());\n    tcdrain(fd);\n    return written;\n}\nstatic std::string graphlangSerialRead(int fd, int maxBytes, int timeoutMs, bool untilNewLine){\n    std::string result;\n    if (fd < 0) return result;\n    auto startTime = std::chrono::steady_clock::now();\n    while ((int)result.size() < maxBytes){\n        int elapsedMs = (int)std::chrono::duration_cast<std::chrono::milliseconds>(std::chrono::steady_clock::now() - startTime).count();\n        if (elapsedMs >= timeoutMs) break;\n        struct pollfd pollItem = {fd, POLLIN, 0};\n        if (poll(&pollItem, 1, timeoutMs - elapsedMs) <= 0) break;\n        char c;\n        if (read(fd, &c, 1) != 1) break;\n        if (untilNewLine && c == '\\n') break;\n        if (untilNewLine && c == '\\r') continue;\n        result += c;\n    }\n    return result;\n}\nstatic void graphlangSerialClose(int fd){\n    if (fd >= 0) close(fd);\n}\n",
    raspiPythonHelper: "# GraphLang HwRaspiZero serial port (UART) helpers - termios, no external module (pyserial not needed)\ndef graphlang_serial_open(device, baud):\n    try:\n        fd = os.open(device, os.O_RDWR | os.O_NOCTTY)\n    except OSError as e:\n        print(\"GraphLang Serial open\", device, e, file=sys.stderr)\n        return -1\n    try:\n        tty.setraw(fd)\n        attrs = termios.tcgetattr(fd)\n        speed = getattr(termios, \"B%d\" % int(baud), None)\n        if speed is None:\n            print(\"GraphLang Serial unsupported baud\", baud, \"using 9600\", file=sys.stderr)\n            speed = termios.B9600\n        attrs[4] = speed\n        attrs[5] = speed\n        attrs[2] |= termios.CLOCAL | termios.CREAD\n        attrs[6][termios.VMIN] = 0\n        attrs[6][termios.VTIME] = 0\n        termios.tcsetattr(fd, termios.TCSANOW, attrs)\n        termios.tcflush(fd, termios.TCIOFLUSH)\n    except termios.error as e:\n        print(\"GraphLang Serial configure\", device, e, file=sys.stderr)\n        os.close(fd)\n        return -1\n    return fd\n\ndef graphlang_serial_write(fd, text):\n    if fd is None or fd < 0:\n        return -1\n    written = os.write(fd, str(text).encode())\n    termios.tcdrain(fd)\n    return written\n\ndef graphlang_serial_read(fd, max_bytes, timeout_ms, until_new_line):\n    result = \"\"\n    if fd is None or fd < 0:\n        return result\n    end_time = time.monotonic() + timeout_ms / 1000.0\n    while len(result) < max_bytes:\n        remaining = end_time - time.monotonic()\n        if remaining <= 0:\n            break\n        ready, _, _ = select.select([fd], [], [], remaining)\n        if not ready:\n            break\n        data = os.read(fd, 1)\n        if len(data) == 0:\n            break\n        c = data.decode(\"latin-1\")\n        if until_new_line and c == \"\\n\":\n            break\n        if until_new_line and c == \"\\r\":\n            continue\n        result += c\n    return result\n\ndef graphlang_serial_close(fd):\n    if fd is not None and fd >= 0:\n        os.close(fd)\n",

});
