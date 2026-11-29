/**
 *  @author LuboJ
 *  @description readAll(fileName)
 *  Reads whole file into string, file is opened and closed inside node. Missing file gives empty string.
 *  C++: [](const std::string& n){ std::ifstream f(n, std::ios::binary); if (!f) { perror(("GraphLang File.readAll " + n).c_str()); return std::string(); } std::stringstream s; s << f.rdbuf(); return s.str(); }({fileName})
 *  python: graphlang_file_read_all({fileName})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} fileName - input port, Path to file.
 *  @returns {string} content - output port, File content.
 */
HwRaspiZero.File.readAll = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.File.readAll",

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
        // content
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("content");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.docString = "File content.";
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
        shape = this.canvas.paper.path('M62,29L72,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M68,25L72,29L68,33');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,"File");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"File","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"readAll");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"readAll","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>readAll(fileName)</b> - HwRaspiZero.File.readAll<br/>Reads whole file into string, file is opened and closed inside node. Missing file gives empty string.<ul><li><i>fileName</i> - Path to file.</li><li><i>content</i> (output) - File content.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["fileName"],
    raspiOptionalInputs: [],
    raspiOutput: "content",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "[](const std::string& n){ std::ifstream f(n, std::ios::binary); if (!f) { perror((\"GraphLang File.readAll \" + n).c_str()); return std::string(); } std::stringstream s; s << f.rdbuf(); return s.str(); }({fileName})", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_file_read_all({fileName})", "requires": []}],
    raspiCppImports: ["#include <cstdio>", "#include <string>", "#include <vector>", "#include <fstream>", "#include <sstream>", "#include <filesystem>", "#include <algorithm>", "#include <system_error>"],
    raspiPythonImports: ["import os", "import sys"],
    raspiCppHelper: "",
    raspiPythonHelper: "# GraphLang HwRaspiZero file helpers, errors are printed and default value returned (same as C++ nodes)\ndef graphlang_file_open(file_name, mode):\n    try:\n        return open(file_name, mode)\n    except OSError as e:\n        print(\"GraphLang File.open\", file_name, e, file=sys.stderr)\n        return None\n\ndef graphlang_file_write_line(file_ref, text):\n    if file_ref is not None:\n        file_ref.write(str(text) + \"\\n\")\n\ndef graphlang_file_read_line(file_ref):\n    if file_ref is None:\n        return \"\"\n    return file_ref.readline().rstrip(\"\\r\\n\")\n\ndef graphlang_file_eof(file_ref):\n    if file_ref is None:\n        return True\n    position = file_ref.tell()\n    if file_ref.read(1) == \"\":\n        return True\n    file_ref.seek(position)\n    return False\n\ndef graphlang_file_read_all(file_name):\n    try:\n        with open(file_name, \"r\", newline=\"\") as file_ref:\n            return file_ref.read()\n    except OSError as e:\n        print(\"GraphLang File.readAll\", file_name, e, file=sys.stderr)\n        return \"\"\n\ndef graphlang_file_write_all(file_name, content, mode):\n    try:\n        with open(file_name, mode, newline=\"\") as file_ref:\n            file_ref.write(str(content))\n        return True\n    except OSError as e:\n        print(\"GraphLang File.write\", file_name, e, file=sys.stderr)\n        return False\n\ndef graphlang_file_remove(path):\n    try:\n        os.remove(path)\n        return True\n    except OSError:\n        return False\n\ndef graphlang_file_list_dir(path):\n    try:\n        return sorted(os.listdir(path))\n    except OSError as e:\n        print(\"GraphLang File.listDir\", path, e, file=sys.stderr)\n        return []\n\ndef graphlang_file_mkdir(path):\n    try:\n        os.makedirs(path, exist_ok=True)\n    except OSError as e:\n        print(\"GraphLang File.mkdir\", path, e, file=sys.stderr)\n    return os.path.isdir(path)\n",

});
