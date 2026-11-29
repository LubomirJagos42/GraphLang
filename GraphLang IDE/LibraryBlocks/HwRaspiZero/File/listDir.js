/**
 *  @author LuboJ
 *  @description listDir(path)
 *  Returns sorted names of files and directories inside directory.
 *  C++: [](const std::string& p){ std::vector<std::string> r; std::error_code e; for (const auto& item : std::filesystem::directory_iterator(p, e)) r.push_back(item.path().filename().string()); std::sort(r.begin(), r.end()); return r; }({path})
 *  python: graphlang_file_list_dir({path})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} path - input port, Directory path, ie. ".".
 *  @returns {vector<string>} names - output port, Array of names.
 */
HwRaspiZero.File.listDir = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.File.listDir",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // path
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("path");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Directory path, ie. \".\".";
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
        // names
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("names");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "vector<string>";
        port.userData.docString = "Array of names.";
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
        shape = this.canvas.paper.path('M30,20L42,20L46,24L70,24L70,40L30,40Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#F3DE22","opacity":1});
        shape.data("name","Rectangle");
        // Line
        shape = this.canvas.paper.path('M30,24L46,24');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M36,30L64,30');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M36,34L64,34');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,"File");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"File","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"listDir");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"listDir","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>listDir(path)</b> - HwRaspiZero.File.listDir<br/>Returns sorted names of files and directories inside directory.<ul><li><i>path</i> - Directory path, ie. \".\".</li><li><i>names</i> (output) - Array of names.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["path"],
    raspiOptionalInputs: [],
    raspiOutput: "names",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "[](const std::string& p){ std::vector<std::string> r; std::error_code e; for (const auto& item : std::filesystem::directory_iterator(p, e)) r.push_back(item.path().filename().string()); std::sort(r.begin(), r.end()); return r; }({path})", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_file_list_dir({path})", "requires": []}],
    raspiCppImports: ["#include <cstdio>", "#include <string>", "#include <vector>", "#include <fstream>", "#include <sstream>", "#include <filesystem>", "#include <algorithm>", "#include <system_error>"],
    raspiPythonImports: ["import os", "import sys"],
    raspiCppHelper: "",
    raspiPythonHelper: "# GraphLang HwRaspiZero file helpers, errors are printed and default value returned (same as C++ nodes)\ndef graphlang_file_open(file_name, mode):\n    try:\n        return open(file_name, mode)\n    except OSError as e:\n        print(\"GraphLang File.open\", file_name, e, file=sys.stderr)\n        return None\n\ndef graphlang_file_write_line(file_ref, text):\n    if file_ref is not None:\n        file_ref.write(str(text) + \"\\n\")\n\ndef graphlang_file_read_line(file_ref):\n    if file_ref is None:\n        return \"\"\n    return file_ref.readline().rstrip(\"\\r\\n\")\n\ndef graphlang_file_eof(file_ref):\n    if file_ref is None:\n        return True\n    position = file_ref.tell()\n    if file_ref.read(1) == \"\":\n        return True\n    file_ref.seek(position)\n    return False\n\ndef graphlang_file_read_all(file_name):\n    try:\n        with open(file_name, \"r\", newline=\"\") as file_ref:\n            return file_ref.read()\n    except OSError as e:\n        print(\"GraphLang File.readAll\", file_name, e, file=sys.stderr)\n        return \"\"\n\ndef graphlang_file_write_all(file_name, content, mode):\n    try:\n        with open(file_name, mode, newline=\"\") as file_ref:\n            file_ref.write(str(content))\n        return True\n    except OSError as e:\n        print(\"GraphLang File.write\", file_name, e, file=sys.stderr)\n        return False\n\ndef graphlang_file_remove(path):\n    try:\n        os.remove(path)\n        return True\n    except OSError:\n        return False\n\ndef graphlang_file_list_dir(path):\n    try:\n        return sorted(os.listdir(path))\n    except OSError as e:\n        print(\"GraphLang File.listDir\", path, e, file=sys.stderr)\n        return []\n\ndef graphlang_file_mkdir(path):\n    try:\n        os.makedirs(path, exist_ok=True)\n    except OSError as e:\n        print(\"GraphLang File.mkdir\", path, e, file=sys.stderr)\n    return os.path.isdir(path)\n",

});
