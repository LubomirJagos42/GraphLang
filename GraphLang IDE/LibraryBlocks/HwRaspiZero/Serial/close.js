/**
 *  @author LuboJ
 *  @description close(fd)
 *  Closes serial port.
 *  C++: graphlangSerialClose({fd})
 *  python: graphlang_serial_close({fd})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} fd - input port, Serial port handle from Serial.open.
 */
HwRaspiZero.Serial.close = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.Serial.close",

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

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOgAAACICAYAAADtXaciAAAQAElEQVR4AeydCbxNVfvHn6OBJpEmQ0SiuSvNxdsnpDSoDJU0aNIoqXiLFBEhKW/+Mn4M8SHK8PZXhoZPQkRkuigy3KuizCXDPe/+LnedztnOPXffe894z+NjnbXX9Oy1f+v+9rPWs9Zeq4ToP0VAEUhaBJSgSds0WjFFQEQJqn8FikASI6AETeLG0aopAkrQxP0N6J0VgXwRUILmC5FmUAQSh4ASNHHY650VgXwRKNYEzcjI8Ksr/hjk+1eewhmKNUFTuF206rFFIGWkpwVBv//+e1FX/DBIGZYVoaJpQdAi4KNFFYGEIqAETSj8enNFIDICStDI+GiqIpBQBIohQROKp95cEYgqAkrQqMKpwhSB6CKgBI0unipNEYgqAkrQqMKpwhSB6CKgBI0unmkuTR8/2ggoQaONqAd5O3fulI4dO0rlypXlmGOOMa5atWomjjQPIgqchYUa5cqVk0ceeaTAZSlAuRo1asgvv/xCUF2cEFCCxgloe5tly5ZJ7dq1pW/fvlK2bFl54IEHjDvhhBNM3JVXXik//vijza5+miOgBI3jH8CBAwekV69ekp2dLWPHjpUlS5bIwIEDjVu8eLEMGjRI1q9fLx06dJC//vorqjWrVauW/P777zJkyJCoylVhsUVACRpbfEOkb926VebNmyfXXHON1K9fPyTN5/NJ06ZNpV69evLll19KZmZmSLoG0hMB7wRNT3xi8tSMM/ft23eYbMaj1157rezfv1+2bdsWkp6VlSVPPvmklC5d2oxZy5cvL506dZI9e/aE5GOseMMNN8iECRPkjDPOMHkff/xxmTt3rrjHoH6/X2bPnm1eClYudaALPmnSJCE9RLgG4o6AEjSOkJ988snCGJOu7W233SbTp0+XvXv3htSgffv2AoGvv/76QPyiRYvkiiuukNGjR8ujjz4qI0eOlEaNGslbb70lzZo1kx07dgTycjF//nx55pln5KGHHpI+ffoIhC1VqhRJIW748OHSoEEDQbP37t1bxowZI+3atZNNmzbJvffeK59//rnov8QioASNI/5HHnmkdOvWTc477zxZuHChNG7c2BiKzj//fGPBpVt78ODBkBoxFu3evbsZk86aNStAyqFDh8qoUaNMd7h///4hZf7++2/p3LmzdOnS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",

    jsonDocument: [],

    docString: "<b>close(fd)</b> - HwRaspiZero.Serial.close<br/>Closes serial port.<ul><li><i>fd</i> - Serial port handle from Serial.open.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["fd"],
    raspiOptionalInputs: [],
    raspiOutput: null,
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "graphlangSerialClose({fd})", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_serial_close({fd})", "requires": []}],
    raspiCppImports: ["#include <termios.h>", "#include <fcntl.h>", "#include <unistd.h>", "#include <poll.h>", "#include <chrono>", "#include <string>", "#include <cstdio>"],
    raspiPythonImports: ["import os", "import sys", "import tty", "import termios", "import select", "import time"],
    raspiCppHelper: "//GraphLang HwRaspiZero serial port (UART) helpers - Linux termios, no external library\nstatic speed_t graphlangSerialSpeed(int baud){\n    switch (baud){\n        case 1200: return B1200;     case 2400: return B2400;     case 4800: return B4800;\n        case 9600: return B9600;     case 19200: return B19200;   case 38400: return B38400;\n        case 57600: return B57600;   case 115200: return B115200; case 230400: return B230400;\n        case 460800: return B460800; case 921600: return B921600;\n        default: fprintf(stderr, \"GraphLang Serial unsupported baud %d, using 9600\\n\", baud); return B9600;\n    }\n}\nstatic int graphlangSerialOpen(const std::string& device, int baud){\n    int fd = open(device.c_str(), O_RDWR | O_NOCTTY | O_CLOEXEC);\n    if (fd < 0){ perror((\"GraphLang Serial open \" + device).c_str()); return -1; }\n    struct termios tty;\n    if (tcgetattr(fd, &tty) != 0){ perror(\"GraphLang Serial tcgetattr\"); close(fd); return -1; }\n    cfmakeraw(&tty);\n    cfsetispeed(&tty, graphlangSerialSpeed(baud));\n    cfsetospeed(&tty, graphlangSerialSpeed(baud));\n    tty.c_cflag |= (CLOCAL | CREAD);\n    tty.c_cc[VMIN] = 0;\n    tty.c_cc[VTIME] = 0;\n    if (tcsetattr(fd, TCSANOW, &tty) != 0){ perror(\"GraphLang Serial tcsetattr\"); close(fd); return -1; }\n    tcflush(fd, TCIOFLUSH);\n    return fd;\n}\nstatic int graphlangSerialWrite(int fd, const std::string& text){\n    if (fd < 0) return -1;\n    int written = (int)write(fd, text.data(), text.size());\n    tcdrain(fd);\n    return written;\n}\nstatic std::string graphlangSerialRead(int fd, int maxBytes, int timeoutMs, bool untilNewLine){\n    std::string result;\n    if (fd < 0) return result;\n    auto startTime = std::chrono::steady_clock::now();\n    while ((int)result.size() < maxBytes){\n        int elapsedMs = (int)std::chrono::duration_cast<std::chrono::milliseconds>(std::chrono::steady_clock::now() - startTime).count();\n        if (elapsedMs >= timeoutMs) break;\n        struct pollfd pollItem = {fd, POLLIN, 0};\n        if (poll(&pollItem, 1, timeoutMs - elapsedMs) <= 0) break;\n        char c;\n        if (read(fd, &c, 1) != 1) break;\n        if (untilNewLine && c == '\\n') break;\n        if (untilNewLine && c == '\\r') continue;\n        result += c;\n    }\n    return result;\n}\nstatic void graphlangSerialClose(int fd){\n    if (fd >= 0) close(fd);\n}\n",
    raspiPythonHelper: "# GraphLang HwRaspiZero serial port (UART) helpers - termios, no external module (pyserial not needed)\ndef graphlang_serial_open(device, baud):\n    try:\n        fd = os.open(device, os.O_RDWR | os.O_NOCTTY)\n    except OSError as e:\n        print(\"GraphLang Serial open\", device, e, file=sys.stderr)\n        return -1\n    try:\n        tty.setraw(fd)\n        attrs = termios.tcgetattr(fd)\n        speed = getattr(termios, \"B%d\" % int(baud), None)\n        if speed is None:\n            print(\"GraphLang Serial unsupported baud\", baud, \"using 9600\", file=sys.stderr)\n            speed = termios.B9600\n        attrs[4] = speed\n        attrs[5] = speed\n        attrs[2] |= termios.CLOCAL | termios.CREAD\n        attrs[6][termios.VMIN] = 0\n        attrs[6][termios.VTIME] = 0\n        termios.tcsetattr(fd, termios.TCSANOW, attrs)\n        termios.tcflush(fd, termios.TCIOFLUSH)\n    except termios.error as e:\n        print(\"GraphLang Serial configure\", device, e, file=sys.stderr)\n        os.close(fd)\n        return -1\n    return fd\n\ndef graphlang_serial_write(fd, text):\n    if fd is None or fd < 0:\n        return -1\n    written = os.write(fd, str(text).encode())\n    termios.tcdrain(fd)\n    return written\n\ndef graphlang_serial_read(fd, max_bytes, timeout_ms, until_new_line):\n    result = \"\"\n    if fd is None or fd < 0:\n        return result\n    end_time = time.monotonic() + timeout_ms / 1000.0\n    while len(result) < max_bytes:\n        remaining = end_time - time.monotonic()\n        if remaining <= 0:\n            break\n        ready, _, _ = select.select([fd], [], [], remaining)\n        if not ready:\n            break\n        data = os.read(fd, 1)\n        if len(data) == 0:\n            break\n        c = data.decode(\"latin-1\")\n        if until_new_line and c == \"\\n\":\n            break\n        if until_new_line and c == \"\\r\":\n            continue\n        result += c\n    return result\n\ndef graphlang_serial_close(fd):\n    if fd is not None and fd >= 0:\n        os.close(fd)\n",

});
