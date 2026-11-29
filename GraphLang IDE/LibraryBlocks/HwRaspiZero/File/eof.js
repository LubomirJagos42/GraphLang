/**
 *  @author LuboJ
 *  @description eof(fileRef)
 *  Returns true when there is nothing more to read in file (also when file reference is null).
 *  C++: [](FILE* f){ if (!f) return true; int c = fgetc(f); if (c == EOF) return true; ungetc(c, f); return false; }({fileRef})
 *  python: graphlang_file_eof({fileRef})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {FILE*} fileRef - input port, File reference from File.fopenMode or File.fopen.
 *  @returns {bool} eof - output port, True at end of file.
 */
HwRaspiZero.File.eof = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.File.eof",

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
        // eof
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("eof");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "bool";
        port.userData.docString = "True at end of file.";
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
        shape = this.canvas.paper.text(0,0,"eof");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"eof","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>eof(fileRef)</b> - HwRaspiZero.File.eof<br/>Returns true when there is nothing more to read in file (also when file reference is null).<ul><li><i>fileRef</i> - File reference from File.fopenMode or File.fopen.</li><li><i>eof</i> (output) - True at end of file.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["fileRef"],
    raspiOptionalInputs: [],
    raspiOutput: "eof",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "[](FILE* f){ if (!f) return true; int c = fgetc(f); if (c == EOF) return true; ungetc(c, f); return false; }({fileRef})", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_file_eof({fileRef})", "requires": []}],
    raspiCppImports: ["#include <cstdio>", "#include <string>", "#include <vector>", "#include <fstream>", "#include <sstream>", "#include <filesystem>", "#include <algorithm>", "#include <system_error>"],
    raspiPythonImports: ["import os", "import sys"],
    raspiCppHelper: "",
    raspiPythonHelper: "# GraphLang HwRaspiZero file helpers, errors are printed and default value returned (same as C++ nodes)\ndef graphlang_file_open(file_name, mode):\n    try:\n        return open(file_name, mode)\n    except OSError as e:\n        print(\"GraphLang File.open\", file_name, e, file=sys.stderr)\n        return None\n\ndef graphlang_file_write_line(file_ref, text):\n    if file_ref is not None:\n        file_ref.write(str(text) + \"\\n\")\n\ndef graphlang_file_read_line(file_ref):\n    if file_ref is None:\n        return \"\"\n    return file_ref.readline().rstrip(\"\\r\\n\")\n\ndef graphlang_file_eof(file_ref):\n    if file_ref is None:\n        return True\n    position = file_ref.tell()\n    if file_ref.read(1) == \"\":\n        return True\n    file_ref.seek(position)\n    return False\n\ndef graphlang_file_read_all(file_name):\n    try:\n        with open(file_name, \"r\", newline=\"\") as file_ref:\n            return file_ref.read()\n    except OSError as e:\n        print(\"GraphLang File.readAll\", file_name, e, file=sys.stderr)\n        return \"\"\n\ndef graphlang_file_write_all(file_name, content, mode):\n    try:\n        with open(file_name, mode, newline=\"\") as file_ref:\n            file_ref.write(str(content))\n        return True\n    except OSError as e:\n        print(\"GraphLang File.write\", file_name, e, file=sys.stderr)\n        return False\n\ndef graphlang_file_remove(path):\n    try:\n        os.remove(path)\n        return True\n    except OSError:\n        return False\n\ndef graphlang_file_list_dir(path):\n    try:\n        return sorted(os.listdir(path))\n    except OSError as e:\n        print(\"GraphLang File.listDir\", path, e, file=sys.stderr)\n        return []\n\ndef graphlang_file_mkdir(path):\n    try:\n        os.makedirs(path, exist_ok=True)\n    except OSError as e:\n        print(\"GraphLang File.mkdir\", path, e, file=sys.stderr)\n    return os.path.isdir(path)\n",

});
