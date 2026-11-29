/**
 *  @author LuboJ
 *  @description writeAll(fileName, content)
 *  Creates (overwrites) file and writes whole content into it, file is opened and closed inside node.
 *  C++: [](const std::string& n, const std::string& c){ std::ofstream f(n, std::ios::binary | std::ios::trunc); f << c; return (bool)f; }({fileName}, {content})
 *  python: graphlang_file_write_all({fileName}, {content}, "w")
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} fileName - input port, Path to file.
 *  @param {string} content - input port, Text to write.
 *  @returns {bool} ok - output port, True when written.
 */
HwRaspiZero.File.writeAll = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.File.writeAll",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // fileName
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("fileName");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Path to file.";
        // content
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("content");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Text to write.";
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
        shape = this.canvas.paper.path('M42,16L54,16L60,22L60,42L42,42Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Line
        shape = this.canvas.paper.path('M54,16L54,22L60,22');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M45,27L56,27');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M45,31L56,31');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M45,35L56,35');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M28,29L38,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M34,25L38,29L34,33');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,"File");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"File","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"writeAll");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"writeAll","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>writeAll(fileName, content)</b> - HwRaspiZero.File.writeAll<br/>Creates (overwrites) file and writes whole content into it, file is opened and closed inside node.<ul><li><i>fileName</i> - Path to file.</li><li><i>content</i> - Text to write.</li><li><i>ok</i> (output) - True when written.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["fileName", "content"],
    raspiOptionalInputs: [],
    raspiOutput: "ok",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "[](const std::string& n, const std::string& c){ std::ofstream f(n, std::ios::binary | std::ios::trunc); f << c; return (bool)f; }({fileName}, {content})", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_file_write_all({fileName}, {content}, \"w\")", "requires": []}],
    raspiCppImports: ["#include <cstdio>", "#include <string>", "#include <vector>", "#include <fstream>", "#include <sstream>", "#include <filesystem>", "#include <algorithm>", "#include <system_error>"],
    raspiPythonImports: ["import os", "import sys"],
    raspiCppHelper: "",
    raspiPythonHelper: "# GraphLang HwRaspiZero file helpers, errors are printed and default value returned (same as C++ nodes)\ndef graphlang_file_open(file_name, mode):\n    try:\n        return open(file_name, mode)\n    except OSError as e:\n        print(\"GraphLang File.open\", file_name, e, file=sys.stderr)\n        return None\n\ndef graphlang_file_write_line(file_ref, text):\n    if file_ref is not None:\n        file_ref.write(str(text) + \"\\n\")\n\ndef graphlang_file_read_line(file_ref):\n    if file_ref is None:\n        return \"\"\n    return file_ref.readline().rstrip(\"\\r\\n\")\n\ndef graphlang_file_eof(file_ref):\n    if file_ref is None:\n        return True\n    position = file_ref.tell()\n    if file_ref.read(1) == \"\":\n        return True\n    file_ref.seek(position)\n    return False\n\ndef graphlang_file_read_all(file_name):\n    try:\n        with open(file_name, \"r\", newline=\"\") as file_ref:\n            return file_ref.read()\n    except OSError as e:\n        print(\"GraphLang File.readAll\", file_name, e, file=sys.stderr)\n        return \"\"\n\ndef graphlang_file_write_all(file_name, content, mode):\n    try:\n        with open(file_name, mode, newline=\"\") as file_ref:\n            file_ref.write(str(content))\n        return True\n    except OSError as e:\n        print(\"GraphLang File.write\", file_name, e, file=sys.stderr)\n        return False\n\ndef graphlang_file_remove(path):\n    try:\n        os.remove(path)\n        return True\n    except OSError:\n        return False\n\ndef graphlang_file_list_dir(path):\n    try:\n        return sorted(os.listdir(path))\n    except OSError as e:\n        print(\"GraphLang File.listDir\", path, e, file=sys.stderr)\n        return []\n\ndef graphlang_file_mkdir(path):\n    try:\n        os.makedirs(path, exist_ok=True)\n    except OSError as e:\n        print(\"GraphLang File.mkdir\", path, e, file=sys.stderr)\n    return os.path.isdir(path)\n",

});
