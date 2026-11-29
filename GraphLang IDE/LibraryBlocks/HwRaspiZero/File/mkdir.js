/**
 *  @author LuboJ
 *  @description mkdir(path)
 *  Creates directory including parent directories, returns true when directory exists afterwards.
 *  C++: [](const std::string& p){ std::error_code e; std::filesystem::create_directories(p, e); return std::filesystem::is_directory(p, e); }({path})
 *  python: graphlang_file_mkdir({path})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} path - input port, Directory path.
 *  @returns {bool} ok - output port, True when directory exists.
 */
HwRaspiZero.File.mkdir = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.File.mkdir",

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
        port.userData.docString = "Directory path.";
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
        port.userData.docString = "True when directory exists.";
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
        // Label
        shape = this.canvas.paper.text(0,0,"+");
        shape.attr({"x":50,"y":32,"text-anchor":"middle","text":"+","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"File");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"File","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"mkdir");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"mkdir","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>mkdir(path)</b> - HwRaspiZero.File.mkdir<br/>Creates directory including parent directories, returns true when directory exists afterwards.<ul><li><i>path</i> - Directory path.</li><li><i>ok</i> (output) - True when directory exists.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["path"],
    raspiOptionalInputs: [],
    raspiOutput: "ok",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "[](const std::string& p){ std::error_code e; std::filesystem::create_directories(p, e); return std::filesystem::is_directory(p, e); }({path})", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_file_mkdir({path})", "requires": []}],
    raspiCppImports: ["#include <cstdio>", "#include <string>", "#include <vector>", "#include <fstream>", "#include <sstream>", "#include <filesystem>", "#include <algorithm>", "#include <system_error>"],
    raspiPythonImports: ["import os", "import sys"],
    raspiCppHelper: "",
    raspiPythonHelper: "# GraphLang HwRaspiZero file helpers, errors are printed and default value returned (same as C++ nodes)\ndef graphlang_file_open(file_name, mode):\n    try:\n        return open(file_name, mode)\n    except OSError as e:\n        print(\"GraphLang File.open\", file_name, e, file=sys.stderr)\n        return None\n\ndef graphlang_file_write_line(file_ref, text):\n    if file_ref is not None:\n        file_ref.write(str(text) + \"\\n\")\n\ndef graphlang_file_read_line(file_ref):\n    if file_ref is None:\n        return \"\"\n    return file_ref.readline().rstrip(\"\\r\\n\")\n\ndef graphlang_file_eof(file_ref):\n    if file_ref is None:\n        return True\n    position = file_ref.tell()\n    if file_ref.read(1) == \"\":\n        return True\n    file_ref.seek(position)\n    return False\n\ndef graphlang_file_read_all(file_name):\n    try:\n        with open(file_name, \"r\", newline=\"\") as file_ref:\n            return file_ref.read()\n    except OSError as e:\n        print(\"GraphLang File.readAll\", file_name, e, file=sys.stderr)\n        return \"\"\n\ndef graphlang_file_write_all(file_name, content, mode):\n    try:\n        with open(file_name, mode, newline=\"\") as file_ref:\n            file_ref.write(str(content))\n        return True\n    except OSError as e:\n        print(\"GraphLang File.write\", file_name, e, file=sys.stderr)\n        return False\n\ndef graphlang_file_remove(path):\n    try:\n        os.remove(path)\n        return True\n    except OSError:\n        return False\n\ndef graphlang_file_list_dir(path):\n    try:\n        return sorted(os.listdir(path))\n    except OSError as e:\n        print(\"GraphLang File.listDir\", path, e, file=sys.stderr)\n        return []\n\ndef graphlang_file_mkdir(path):\n    try:\n        os.makedirs(path, exist_ok=True)\n    except OSError as e:\n        print(\"GraphLang File.mkdir\", path, e, file=sys.stderr)\n    return os.path.isdir(path)\n",

});
