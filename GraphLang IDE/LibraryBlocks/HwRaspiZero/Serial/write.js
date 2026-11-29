/**
 *  @author LuboJ
 *  @description write(fd, text)
 *  Sends text to serial port and waits until it is transmitted, add "\n" for new line.
 *  C++: graphlangSerialWrite({fd}, {text})
 *  python: graphlang_serial_write({fd}, {text})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} fd - input port, Serial port handle from Serial.open.
 *  @param {string} text - input port, Text to send.
 *  @returns {int} count - output port, Count of written bytes, -1 on error.
 */
HwRaspiZero.Serial.write = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.Serial.write",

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
        port.userData.docString = "Serial port handle from Serial.open.";
        // text
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("text");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Text to send.";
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
        // count
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("count");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.docString = "Count of written bytes, -1 on error.";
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

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOgAAACICAYAAADtXaciAAAQAElEQVR4AeydB3RU1dbHd3iiWCiKjYCASLNhEJe9A4INVARULFhYgC4RQeQpPFQEC2LlfRoQcIFtISjF50OqukTgk2JUei8J2OmKlMy7v5OcYeYmmdxk5k5mMpvFzqn3nHP/9/5nn3b3qSD6TxFQBBIWASVowj4abZgiIKIE1bdAEUhgBJSgCfxwtGmKgBK07N4BrVkRKBYBJWixEGkGRaDsEFCClh32WrMiUCwC5ZqgGRkZAZXyj0Gxb3kSZyjXBE3i56JN9xeBpCk9JQj63XffiUr5wyBpWBZFQ1OCoFHgo5cqAmWKgBK0TOHXyhWByAgoQSPjo6mKQJkiUA4JWqZ4auWKQEwRUILGFE4tTBGILQJK0NjiqaUpAjFFQAkaUzi1MEUgtggoQWOLZ4qXprcfawSUoLFG1EN5O3fulH79+knt2rXlyCOPNFKvXj0TR5qHIkqchY0a1atXlwceeKDE13IB1zVs2FB++ukngipxQkAJGiegbTVLliyRZs2aySuvvCLHHnus3HPPPUYqV65s4i688EJZs2aNza5uiiOgBI3jC3DgwAEZMmSIbNmyRT788EP5/vvvJTMz00hWVpaMGDFCNm7cKH379pW//vorpi1r2rSp/P777zJy5MiYlquF+YuAEtRffMNK/+2332T+/PlyySWXSIsWLcLS0tLS5NZbb5XmzZvLl19+KStWrAhL10BqIuCdoKmJjy93zThz3759BcpmPHrppZfK/v37Zdu2bWHpOTk58uCDD0qVKlXMmLVGjRrSv39/2bNnT1g+xorXXHONTJgwQU455RSTt1u3bjJv3jxxj0EDgYDMmTPH/CjYcmkDXfBJkyYJ6WGFayDuCChB4wj58ccfL4wx6dq2adNGpk+fLnv37g1rweOPPy4Q+Oqrrw7GL168WC644AJ57733pEuXLjJ27Fi57rrr5OWXX5b27dvLjh07gnnxfPvtt/Lwww/LfffdJ0OHDhUIW6lSJZLC5J133pGWLVsKmv2ll16SDz74QHr16iXZ2dnSqVMnmT17tui/skVACRpH/A877DAZNGiQnHHGGbJo0SJp27atmSg688wzzQwu3dqDBw+GtYix6ODBg82YdNasWUFSjho1St59913THR42bFjYNX///bcMGDBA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",

    jsonDocument: [],

    docString: "<b>write(fd, text)</b> - HwRaspiZero.Serial.write<br/>Sends text to serial port and waits until it is transmitted, add \"\\n\" for new line.<ul><li><i>fd</i> - Serial port handle from Serial.open.</li><li><i>text</i> - Text to send.</li><li><i>count</i> (output) - Count of written bytes, -1 on error.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["fd", "text"],
    raspiOptionalInputs: [],
    raspiOutput: "count",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "graphlangSerialWrite({fd}, {text})", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_serial_write({fd}, {text})", "requires": []}],
    raspiCppImports: ["#include <termios.h>", "#include <fcntl.h>", "#include <unistd.h>", "#include <poll.h>", "#include <chrono>", "#include <string>", "#include <cstdio>"],
    raspiPythonImports: ["import os", "import sys", "import tty", "import termios", "import select", "import time"],
    raspiCppHelper: "//GraphLang HwRaspiZero serial port (UART) helpers - Linux termios, no external library\nstatic speed_t graphlangSerialSpeed(int baud){\n    switch (baud){\n        case 1200: return B1200;     case 2400: return B2400;     case 4800: return B4800;\n        case 9600: return B9600;     case 19200: return B19200;   case 38400: return B38400;\n        case 57600: return B57600;   case 115200: return B115200; case 230400: return B230400;\n        case 460800: return B460800; case 921600: return B921600;\n        default: fprintf(stderr, \"GraphLang Serial unsupported baud %d, using 9600\\n\", baud); return B9600;\n    }\n}\nstatic int graphlangSerialOpen(const std::string& device, int baud){\n    int fd = open(device.c_str(), O_RDWR | O_NOCTTY | O_CLOEXEC);\n    if (fd < 0){ perror((\"GraphLang Serial open \" + device).c_str()); return -1; }\n    struct termios tty;\n    if (tcgetattr(fd, &tty) != 0){ perror(\"GraphLang Serial tcgetattr\"); close(fd); return -1; }\n    cfmakeraw(&tty);\n    cfsetispeed(&tty, graphlangSerialSpeed(baud));\n    cfsetospeed(&tty, graphlangSerialSpeed(baud));\n    tty.c_cflag |= (CLOCAL | CREAD);\n    tty.c_cc[VMIN] = 0;\n    tty.c_cc[VTIME] = 0;\n    if (tcsetattr(fd, TCSANOW, &tty) != 0){ perror(\"GraphLang Serial tcsetattr\"); close(fd); return -1; }\n    tcflush(fd, TCIOFLUSH);\n    return fd;\n}\nstatic int graphlangSerialWrite(int fd, const std::string& text){\n    if (fd < 0) return -1;\n    int written = (int)write(fd, text.data(), text.size());\n    tcdrain(fd);\n    return written;\n}\nstatic std::string graphlangSerialRead(int fd, int maxBytes, int timeoutMs, bool untilNewLine){\n    std::string result;\n    if (fd < 0) return result;\n    auto startTime = std::chrono::steady_clock::now();\n    while ((int)result.size() < maxBytes){\n        int elapsedMs = (int)std::chrono::duration_cast<std::chrono::milliseconds>(std::chrono::steady_clock::now() - startTime).count();\n        if (elapsedMs >= timeoutMs) break;\n        struct pollfd pollItem = {fd, POLLIN, 0};\n        if (poll(&pollItem, 1, timeoutMs - elapsedMs) <= 0) break;\n        char c;\n        if (read(fd, &c, 1) != 1) break;\n        if (untilNewLine && c == '\\n') break;\n        if (untilNewLine && c == '\\r') continue;\n        result += c;\n    }\n    return result;\n}\nstatic void graphlangSerialClose(int fd){\n    if (fd >= 0) close(fd);\n}\n",
    raspiPythonHelper: "# GraphLang HwRaspiZero serial port (UART) helpers - termios, no external module (pyserial not needed)\ndef graphlang_serial_open(device, baud):\n    try:\n        fd = os.open(device, os.O_RDWR | os.O_NOCTTY)\n    except OSError as e:\n        print(\"GraphLang Serial open\", device, e, file=sys.stderr)\n        return -1\n    try:\n        tty.setraw(fd)\n        attrs = termios.tcgetattr(fd)\n        speed = getattr(termios, \"B%d\" % int(baud), None)\n        if speed is None:\n            print(\"GraphLang Serial unsupported baud\", baud, \"using 9600\", file=sys.stderr)\n            speed = termios.B9600\n        attrs[4] = speed\n        attrs[5] = speed\n        attrs[2] |= termios.CLOCAL | termios.CREAD\n        attrs[6][termios.VMIN] = 0\n        attrs[6][termios.VTIME] = 0\n        termios.tcsetattr(fd, termios.TCSANOW, attrs)\n        termios.tcflush(fd, termios.TCIOFLUSH)\n    except termios.error as e:\n        print(\"GraphLang Serial configure\", device, e, file=sys.stderr)\n        os.close(fd)\n        return -1\n    return fd\n\ndef graphlang_serial_write(fd, text):\n    if fd is None or fd < 0:\n        return -1\n    written = os.write(fd, str(text).encode())\n    termios.tcdrain(fd)\n    return written\n\ndef graphlang_serial_read(fd, max_bytes, timeout_ms, until_new_line):\n    result = \"\"\n    if fd is None or fd < 0:\n        return result\n    end_time = time.monotonic() + timeout_ms / 1000.0\n    while len(result) < max_bytes:\n        remaining = end_time - time.monotonic()\n        if remaining <= 0:\n            break\n        ready, _, _ = select.select([fd], [], [], remaining)\n        if not ready:\n            break\n        data = os.read(fd, 1)\n        if len(data) == 0:\n            break\n        c = data.decode(\"latin-1\")\n        if until_new_line and c == \"\\n\":\n            break\n        if until_new_line and c == \"\\r\":\n            continue\n        result += c\n    return result\n\ndef graphlang_serial_close(fd):\n    if fd is not None and fd >= 0:\n        os.close(fd)\n",

});
