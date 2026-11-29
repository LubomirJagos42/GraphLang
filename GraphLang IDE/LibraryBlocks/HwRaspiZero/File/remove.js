/**
 *  @author LuboJ
 *  @description remove(path)
 *  Deletes file (not directory), returns true when file was deleted.
 *  C++: (std::remove(std::string({path}).c_str()) == 0)
 *  python: graphlang_file_remove({path})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} path - input port, Path to file.
 *  @returns {bool} ok - output port, True when deleted.
 */
HwRaspiZero.File.remove = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.File.remove",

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
        // ok
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("ok");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "bool";
        port.userData.docString = "True when deleted.";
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
        shape = this.canvas.paper.path('M30,18L40,28');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#D02020","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M40,18L30,28');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#D02020","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,"File");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"File","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"remove");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"remove","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>remove(path)</b> - HwRaspiZero.File.remove<br/>Deletes file (not directory), returns true when file was deleted.<ul><li><i>path</i> - Path to file.</li><li><i>ok</i> (output) - True when deleted.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["path"],
    raspiOptionalInputs: [],
    raspiOutput: "ok",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "(std::remove(std::string({path}).c_str()) == 0)", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_file_remove({path})", "requires": []}],
    raspiCppImports: ["#include <cstdio>", "#include <string>", "#include <vector>", "#include <fstream>", "#include <sstream>", "#include <filesystem>", "#include <algorithm>", "#include <system_error>"],
    raspiPythonImports: ["import os", "import sys"],
    raspiCppHelper: "",
    raspiPythonHelper: "# GraphLang HwRaspiZero file helpers, errors are printed and default value returned (same as C++ nodes)\ndef graphlang_file_open(file_name, mode):\n    try:\n        return open(file_name, mode)\n    except OSError as e:\n        print(\"GraphLang File.open\", file_name, e, file=sys.stderr)\n        return None\n\ndef graphlang_file_write_line(file_ref, text):\n    if file_ref is not None:\n        file_ref.write(str(text) + \"\\n\")\n\ndef graphlang_file_read_line(file_ref):\n    if file_ref is None:\n        return \"\"\n    return file_ref.readline().rstrip(\"\\r\\n\")\n\ndef graphlang_file_eof(file_ref):\n    if file_ref is None:\n        return True\n    position = file_ref.tell()\n    if file_ref.read(1) == \"\":\n        return True\n    file_ref.seek(position)\n    return False\n\ndef graphlang_file_read_all(file_name):\n    try:\n        with open(file_name, \"r\", newline=\"\") as file_ref:\n            return file_ref.read()\n    except OSError as e:\n        print(\"GraphLang File.readAll\", file_name, e, file=sys.stderr)\n        return \"\"\n\ndef graphlang_file_write_all(file_name, content, mode):\n    try:\n        with open(file_name, mode, newline=\"\") as file_ref:\n            file_ref.write(str(content))\n        return True\n    except OSError as e:\n        print(\"GraphLang File.write\", file_name, e, file=sys.stderr)\n        return False\n\ndef graphlang_file_remove(path):\n    try:\n        os.remove(path)\n        return True\n    except OSError:\n        return False\n\ndef graphlang_file_list_dir(path):\n    try:\n        return sorted(os.listdir(path))\n    except OSError as e:\n        print(\"GraphLang File.listDir\", path, e, file=sys.stderr)\n        return []\n\ndef graphlang_file_mkdir(path):\n    try:\n        os.makedirs(path, exist_ok=True)\n    except OSError as e:\n        print(\"GraphLang File.mkdir\", path, e, file=sys.stderr)\n    return os.path.isdir(path)\n",

});
