/**
 *  @author LuboJ
 *  @description readLine(fileRef)
 *  Reads one line from opened file (without new line character), returns empty string at end of file.
 *  C++: [](FILE* f){ std::string r; if (!f) return r; int c; while ((c = fgetc(f)) != EOF && c != '\n'){ if (c != '\r') r += (char)c; } return r; }({fileRef})
 *  python: graphlang_file_read_line({fileRef})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {FILE*} fileRef - input port, File reference from File.fopenMode or File.fopen.
 *  @returns {string} line - output port, Line text.
 */
HwRaspiZero.File.readLine = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.File.readLine",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // fileRef
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("fileRef");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "FILE*";
        port.userData.connectionMandatory = true;
        port.userData.docString = "File reference from File.fopenMode or File.fopen.";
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
        port.userData.docString = "Line text.";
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

    symbolPicture: "data:image/png;base64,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",

    jsonDocument: [],

    docString: "<b>readLine(fileRef)</b> - HwRaspiZero.File.readLine<br/>Reads one line from opened file (without new line character), returns empty string at end of file.<ul><li><i>fileRef</i> - File reference from File.fopenMode or File.fopen.</li><li><i>line</i> (output) - Line text.</li></ul><i>Tip:</i> Read all lines in WhileLoop with File.eof as stop condition.<br/><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["fileRef"],
    raspiOptionalInputs: [],
    raspiOutput: "line",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "[](FILE* f){ std::string r; if (!f) return r; int c; while ((c = fgetc(f)) != EOF && c != '\\n'){ if (c != '\\r') r += (char)c; } return r; }({fileRef})", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_file_read_line({fileRef})", "requires": []}],
    raspiCppImports: ["#include <cstdio>", "#include <string>", "#include <vector>", "#include <fstream>", "#include <sstream>", "#include <filesystem>", "#include <algorithm>", "#include <system_error>"],
    raspiPythonImports: ["import os", "import sys"],
    raspiCppHelper: "",
    raspiPythonHelper: "# GraphLang HwRaspiZero file helpers, errors are printed and default value returned (same as C++ nodes)\ndef graphlang_file_open(file_name, mode):\n    try:\n        return open(file_name, mode)\n    except OSError as e:\n        print(\"GraphLang File.open\", file_name, e, file=sys.stderr)\n        return None\n\ndef graphlang_file_write_line(file_ref, text):\n    if file_ref is not None:\n        file_ref.write(str(text) + \"\\n\")\n\ndef graphlang_file_read_line(file_ref):\n    if file_ref is None:\n        return \"\"\n    return file_ref.readline().rstrip(\"\\r\\n\")\n\ndef graphlang_file_eof(file_ref):\n    if file_ref is None:\n        return True\n    position = file_ref.tell()\n    if file_ref.read(1) == \"\":\n        return True\n    file_ref.seek(position)\n    return False\n\ndef graphlang_file_read_all(file_name):\n    try:\n        with open(file_name, \"r\", newline=\"\") as file_ref:\n            return file_ref.read()\n    except OSError as e:\n        print(\"GraphLang File.readAll\", file_name, e, file=sys.stderr)\n        return \"\"\n\ndef graphlang_file_write_all(file_name, content, mode):\n    try:\n        with open(file_name, mode, newline=\"\") as file_ref:\n            file_ref.write(str(content))\n        return True\n    except OSError as e:\n        print(\"GraphLang File.write\", file_name, e, file=sys.stderr)\n        return False\n\ndef graphlang_file_remove(path):\n    try:\n        os.remove(path)\n        return True\n    except OSError:\n        return False\n\ndef graphlang_file_list_dir(path):\n    try:\n        return sorted(os.listdir(path))\n    except OSError as e:\n        print(\"GraphLang File.listDir\", path, e, file=sys.stderr)\n        return []\n\ndef graphlang_file_mkdir(path):\n    try:\n        os.makedirs(path, exist_ok=True)\n    except OSError as e:\n        print(\"GraphLang File.mkdir\", path, e, file=sys.stderr)\n    return os.path.isdir(path)\n",

});
