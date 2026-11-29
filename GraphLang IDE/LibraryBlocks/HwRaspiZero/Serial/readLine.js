/**
 *  @author LuboJ
 *  @description readLine(fd, timeoutMs)
 *  Reads characters until new line or timeout, returns line without \r\n (empty string when nothing came).
 *  C++: graphlangSerialRead({fd}, 4096, {timeoutMs}, true)
 *  python: graphlang_serial_read({fd}, 4096, {timeoutMs}, True)
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} fd - input port, Serial port handle from Serial.open.
 *  @param {int} timeoutMs - input port, Timeout in ms, unconnected = 1000.
 *  @returns {string} line - output port, Received line.
 */
HwRaspiZero.Serial.readLine = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.Serial.readLine",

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
        // timeoutMs
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("timeoutMs");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = false;
        port.userData.docString = "Timeout in ms, unconnected = 1000.";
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
        // line
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("line");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.docString = "Received line.";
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
        shape = this.canvas.paper.text(0,0,"readLine");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"readLine","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOgAAACICAYAAADtXaciAAAQAElEQVR4AeydB5gUVbbHz7CimBATyICkh8DqiijmtCggmABF0KeogPoJqIgYWJXFB6IiZl0RBPXDhAEEQSWKPkVRMYwSHIkOzIABA8lAmN76Xea21cV0TzXdXd09feab2zeH+lf969xU51YR/VMEFIGMRUAJmrG3RhumCIgoQfUpUAQyGAElaAbfHG2aIqAETd8zoDUrAhUioAStECJNoAikDwElaPqw15oVgQoRqNQEbdGiRUhN5cegwqc8ixNUaoJm8X3RpqcWgawpPScI+sUXX4iayodB1rAsgYbmBEETwEezKgJpRUAJmlb4tXJFIDYCStDY+GisIpBWBCohQdOKp1auCCQVASVoUuHUwhSB5CKgBE0unlqaIpBUBJSgSYVTC1MEkouAEjS5eOZ4aXr5yUZACZpsRH2Ut379ern99tulXr16svvuuxvTqFEjE0acjyLiTsJGjf3331+uvPLKuPOSgXxNmjSR7777Dq+agBBQggYEtK1mwYIF0rJlS3nwwQdl3333lcsvv9yYvffe24Qdf/zxsnTpUptc7RxHQAka4AOwdetWGT58uKxevVrGjRsnX375pYwcOdKYgoICefLJJ6WoqEgGDBggv//+e1JbduSRR8pPP/0kY8aMSWq5WlhqEVCCphbfiNLXrl0rH330kZx00knSpk2biLi8vDy54IILpHXr1vLuu+9KYWFhRLx6chMB/wTNTXxSctWMMzdv3rxD2YxHTz75ZNmyZYv88ssvEfElJSXSp08fqV69uhmz1q5dWwYOHCibNm2KSMdY8YwzzpDx48fLwQcfbNL26tVL5s6dK94xaCgUkjlz5piXgi2XNtAFnzRpkhAfUbh6AkdACRog5AcccIAwxqRr26FDB5kxY4b88ccfES245ZZbBAKffvrp4fDPP/9cjjvuOHn++eflqquukmeffVbOOusseeCBB6RLly6ybt26cFocn3zyiVx33XXSs2dPuf/++wXCVqtWjagI88wzz0jbtm0FyX7ffffJiy++KP3795fi4mK55JJLZPbs2aJ/6UVACRog/rvssosMHTpUDj30UPnss8+kY8eOZqLosMMOMzO4dGu3bdsW0SLGonfddZcZk7799tthUj711FPy3HPPme7wY489FpHnzz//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",

    jsonDocument: [],

    docString: "<b>readLine(fd, timeoutMs)</b> - HwRaspiZero.Serial.readLine<br/>Reads characters until new line or timeout, returns line without \\r\\n (empty string when nothing came).<ul><li><i>fd</i> - Serial port handle from Serial.open.</li><li><i>timeoutMs</i> - Timeout in ms, unconnected = 1000.</li><li><i>line</i> (output) - Received line.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["fd", "timeoutMs"],
    raspiOptionalInputs: ["timeoutMs"],
    raspiOutput: "line",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "graphlangSerialRead({fd}, 4096, {timeoutMs}, true)", "requires": ["timeoutMs"]}, {"code": "graphlangSerialRead({fd}, 4096, 1000, true)", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_serial_read({fd}, 4096, {timeoutMs}, True)", "requires": ["timeoutMs"]}, {"code": "graphlang_serial_read({fd}, 4096, 1000, True)", "requires": []}],
    raspiCppImports: ["#include <termios.h>", "#include <fcntl.h>", "#include <unistd.h>", "#include <poll.h>", "#include <chrono>", "#include <string>", "#include <cstdio>"],
    raspiPythonImports: ["import os", "import sys", "import tty", "import termios", "import select", "import time"],
    raspiCppHelper: "//GraphLang HwRaspiZero serial port (UART) helpers - Linux termios, no external library\nstatic speed_t graphlangSerialSpeed(int baud){\n    switch (baud){\n        case 1200: return B1200;     case 2400: return B2400;     case 4800: return B4800;\n        case 9600: return B9600;     case 19200: return B19200;   case 38400: return B38400;\n        case 57600: return B57600;   case 115200: return B115200; case 230400: return B230400;\n        case 460800: return B460800; case 921600: return B921600;\n        default: fprintf(stderr, \"GraphLang Serial unsupported baud %d, using 9600\\n\", baud); return B9600;\n    }\n}\nstatic int graphlangSerialOpen(const std::string& device, int baud){\n    int fd = open(device.c_str(), O_RDWR | O_NOCTTY | O_CLOEXEC);\n    if (fd < 0){ perror((\"GraphLang Serial open \" + device).c_str()); return -1; }\n    struct termios tty;\n    if (tcgetattr(fd, &tty) != 0){ perror(\"GraphLang Serial tcgetattr\"); close(fd); return -1; }\n    cfmakeraw(&tty);\n    cfsetispeed(&tty, graphlangSerialSpeed(baud));\n    cfsetospeed(&tty, graphlangSerialSpeed(baud));\n    tty.c_cflag |= (CLOCAL | CREAD);\n    tty.c_cc[VMIN] = 0;\n    tty.c_cc[VTIME] = 0;\n    if (tcsetattr(fd, TCSANOW, &tty) != 0){ perror(\"GraphLang Serial tcsetattr\"); close(fd); return -1; }\n    tcflush(fd, TCIOFLUSH);\n    return fd;\n}\nstatic int graphlangSerialWrite(int fd, const std::string& text){\n    if (fd < 0) return -1;\n    int written = (int)write(fd, text.data(), text.size());\n    tcdrain(fd);\n    return written;\n}\nstatic std::string graphlangSerialRead(int fd, int maxBytes, int timeoutMs, bool untilNewLine){\n    std::string result;\n    if (fd < 0) return result;\n    auto startTime = std::chrono::steady_clock::now();\n    while ((int)result.size() < maxBytes){\n        int elapsedMs = (int)std::chrono::duration_cast<std::chrono::milliseconds>(std::chrono::steady_clock::now() - startTime).count();\n        if (elapsedMs >= timeoutMs) break;\n        struct pollfd pollItem = {fd, POLLIN, 0};\n        if (poll(&pollItem, 1, timeoutMs - elapsedMs) <= 0) break;\n        char c;\n        if (read(fd, &c, 1) != 1) break;\n        if (untilNewLine && c == '\\n') break;\n        if (untilNewLine && c == '\\r') continue;\n        result += c;\n    }\n    return result;\n}\nstatic void graphlangSerialClose(int fd){\n    if (fd >= 0) close(fd);\n}\n",
    raspiPythonHelper: "# GraphLang HwRaspiZero serial port (UART) helpers - termios, no external module (pyserial not needed)\ndef graphlang_serial_open(device, baud):\n    try:\n        fd = os.open(device, os.O_RDWR | os.O_NOCTTY)\n    except OSError as e:\n        print(\"GraphLang Serial open\", device, e, file=sys.stderr)\n        return -1\n    try:\n        tty.setraw(fd)\n        attrs = termios.tcgetattr(fd)\n        speed = getattr(termios, \"B%d\" % int(baud), None)\n        if speed is None:\n            print(\"GraphLang Serial unsupported baud\", baud, \"using 9600\", file=sys.stderr)\n            speed = termios.B9600\n        attrs[4] = speed\n        attrs[5] = speed\n        attrs[2] |= termios.CLOCAL | termios.CREAD\n        attrs[6][termios.VMIN] = 0\n        attrs[6][termios.VTIME] = 0\n        termios.tcsetattr(fd, termios.TCSANOW, attrs)\n        termios.tcflush(fd, termios.TCIOFLUSH)\n    except termios.error as e:\n        print(\"GraphLang Serial configure\", device, e, file=sys.stderr)\n        os.close(fd)\n        return -1\n    return fd\n\ndef graphlang_serial_write(fd, text):\n    if fd is None or fd < 0:\n        return -1\n    written = os.write(fd, str(text).encode())\n    termios.tcdrain(fd)\n    return written\n\ndef graphlang_serial_read(fd, max_bytes, timeout_ms, until_new_line):\n    result = \"\"\n    if fd is None or fd < 0:\n        return result\n    end_time = time.monotonic() + timeout_ms / 1000.0\n    while len(result) < max_bytes:\n        remaining = end_time - time.monotonic()\n        if remaining <= 0:\n            break\n        ready, _, _ = select.select([fd], [], [], remaining)\n        if not ready:\n            break\n        data = os.read(fd, 1)\n        if len(data) == 0:\n            break\n        c = data.decode(\"latin-1\")\n        if until_new_line and c == \"\\n\":\n            break\n        if until_new_line and c == \"\\r\":\n            continue\n        result += c\n    return result\n\ndef graphlang_serial_close(fd):\n    if fd is not None and fd >= 0:\n        os.close(fd)\n",

});
