/**
 *  @author LuboJ
 *  @description exists(path)
 *  Returns true when file or directory exists.
 *  C++: [](const std::string& p){ std::error_code e; return std::filesystem::exists(p, e); }({path})
 *  python: os.path.exists({path})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} path - input port, Path to file or directory.
 *  @returns {bool} exists - output port, True when exists.
 */
HwRaspiZero.File.exists = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.File.exists",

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
        port.userData.docString = "Path to file or directory.";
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
        // exists
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("exists");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "bool";
        port.userData.docString = "True when exists.";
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
        // Label
        shape = this.canvas.paper.text(0,0,"?");
        shape.attr({"x":33,"y":22,"text-anchor":"middle","text":"?","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"File");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"File","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"exists");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"exists","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>exists(path)</b> - HwRaspiZero.File.exists<br/>Returns true when file or directory exists.<ul><li><i>path</i> - Path to file or directory.</li><li><i>exists</i> (output) - True when exists.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["path"],
    raspiOptionalInputs: [],
    raspiOutput: "exists",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "[](const std::string& p){ std::error_code e; return std::filesystem::exists(p, e); }({path})", "requires": []}],
    raspiPythonTemplates: [{"code": "os.path.exists({path})", "requires": []}],
    raspiCppImports: ["#include <cstdio>", "#include <string>", "#include <vector>", "#include <fstream>", "#include <sstream>", "#include <filesystem>", "#include <algorithm>", "#include <system_error>"],
    raspiPythonImports: ["import os", "import sys"],
    raspiCppHelper: "",
    raspiPythonHelper: "# GraphLang HwRaspiZero file helpers, errors are printed and default value returned (same as C++ nodes)\ndef graphlang_file_open(file_name, mode):\n    try:\n        return open(file_name, mode)\n    except OSError as e:\n        print(\"GraphLang File.open\", file_name, e, file=sys.stderr)\n        return None\n\ndef graphlang_file_write_line(file_ref, text):\n    if file_ref is not None:\n        file_ref.write(str(text) + \"\\n\")\n\ndef graphlang_file_read_line(file_ref):\n    if file_ref is None:\n        return \"\"\n    return file_ref.readline().rstrip(\"\\r\\n\")\n\ndef graphlang_file_eof(file_ref):\n    if file_ref is None:\n        return True\n    position = file_ref.tell()\n    if file_ref.read(1) == \"\":\n        return True\n    file_ref.seek(position)\n    return False\n\ndef graphlang_file_read_all(file_name):\n    try:\n        with open(file_name, \"r\", newline=\"\") as file_ref:\n            return file_ref.read()\n    except OSError as e:\n        print(\"GraphLang File.readAll\", file_name, e, file=sys.stderr)\n        return \"\"\n\ndef graphlang_file_write_all(file_name, content, mode):\n    try:\n        with open(file_name, mode, newline=\"\") as file_ref:\n            file_ref.write(str(content))\n        return True\n    except OSError as e:\n        print(\"GraphLang File.write\", file_name, e, file=sys.stderr)\n        return False\n\ndef graphlang_file_remove(path):\n    try:\n        os.remove(path)\n        return True\n    except OSError:\n        return False\n\ndef graphlang_file_list_dir(path):\n    try:\n        return sorted(os.listdir(path))\n    except OSError as e:\n        print(\"GraphLang File.listDir\", path, e, file=sys.stderr)\n        return []\n\ndef graphlang_file_mkdir(path):\n    try:\n        os.makedirs(path, exist_ok=True)\n    except OSError as e:\n        print(\"GraphLang File.mkdir\", path, e, file=sys.stderr)\n    return os.path.isdir(path)\n",

});
