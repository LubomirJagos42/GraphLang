/**
 *  @author LuboJ
 *  @description writeLine(fileRef, text)
 *  Writes text and new line character into opened file.
 *  C++: if ({fileRef}) { fputs(std::string({text}).c_str(), {fileRef}); fputc('\n', {fileRef}); }
 *  python: graphlang_file_write_line({fileRef}, {text})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {FILE*} fileRef - input port, File reference from File.fopenMode or File.fopen.
 *  @param {string} text - input port, Text to write.
 */
HwRaspiZero.File.writeLine = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.File.writeLine",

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
        // text
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("text");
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
        shape = this.canvas.paper.text(0,0,"writeLine");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"writeLine","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>writeLine(fileRef, text)</b> - HwRaspiZero.File.writeLine<br/>Writes text and new line character into opened file.<ul><li><i>fileRef</i> - File reference from File.fopenMode or File.fopen.</li><li><i>text</i> - Text to write.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["fileRef", "text"],
    raspiOptionalInputs: [],
    raspiOutput: null,
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "if ({fileRef}) { fputs(std::string({text}).c_str(), {fileRef}); fputc('\\n', {fileRef}); }", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_file_write_line({fileRef}, {text})", "requires": []}],
    raspiCppImports: ["#include <cstdio>", "#include <string>", "#include <vector>", "#include <fstream>", "#include <sstream>", "#include <filesystem>", "#include <algorithm>", "#include <system_error>"],
    raspiPythonImports: ["import os", "import sys"],
    raspiCppHelper: "",
    raspiPythonHelper: "# GraphLang HwRaspiZero file helpers, errors are printed and default value returned (same as C++ nodes)\ndef graphlang_file_open(file_name, mode):\n    try:\n        return open(file_name, mode)\n    except OSError as e:\n        print(\"GraphLang File.open\", file_name, e, file=sys.stderr)\n        return None\n\ndef graphlang_file_write_line(file_ref, text):\n    if file_ref is not None:\n        file_ref.write(str(text) + \"\\n\")\n\ndef graphlang_file_read_line(file_ref):\n    if file_ref is None:\n        return \"\"\n    return file_ref.readline().rstrip(\"\\r\\n\")\n\ndef graphlang_file_eof(file_ref):\n    if file_ref is None:\n        return True\n    position = file_ref.tell()\n    if file_ref.read(1) == \"\":\n        return True\n    file_ref.seek(position)\n    return False\n\ndef graphlang_file_read_all(file_name):\n    try:\n        with open(file_name, \"r\", newline=\"\") as file_ref:\n            return file_ref.read()\n    except OSError as e:\n        print(\"GraphLang File.readAll\", file_name, e, file=sys.stderr)\n        return \"\"\n\ndef graphlang_file_write_all(file_name, content, mode):\n    try:\n        with open(file_name, mode, newline=\"\") as file_ref:\n            file_ref.write(str(content))\n        return True\n    except OSError as e:\n        print(\"GraphLang File.write\", file_name, e, file=sys.stderr)\n        return False\n\ndef graphlang_file_remove(path):\n    try:\n        os.remove(path)\n        return True\n    except OSError:\n        return False\n\ndef graphlang_file_list_dir(path):\n    try:\n        return sorted(os.listdir(path))\n    except OSError as e:\n        print(\"GraphLang File.listDir\", path, e, file=sys.stderr)\n        return []\n\ndef graphlang_file_mkdir(path):\n    try:\n        os.makedirs(path, exist_ok=True)\n    except OSError as e:\n        print(\"GraphLang File.mkdir\", path, e, file=sys.stderr)\n    return os.path.isdir(path)\n",

});
