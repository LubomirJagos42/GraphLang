/**
 *  @author LuboJ
 *  @description fopenMode(fileName, mode)
 *  Opens file with given mode: "r" read, "w" write (new/empty file), "a" append, "r+" read and write. On error prints message and returns null (python None).
 *  C++: [](const std::string& n, const std::string& m){ FILE* f = fopen(n.c_str(), m.c_str()); if (!f) perror(("GraphLang File.open " + n).c_str()); return f; }({fileName}, {mode})
 *  python: graphlang_file_open({fileName}, {mode})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} fileName - input port, Path to file.
 *  @param {string} mode - input port, Open mode, ie. "r", "w", "a". Unconnected = "r".
 *  @returns {FILE*} fileRef - output port, File reference, pass it to read/write nodes and close it by File.fclose.
 */
HwRaspiZero.File.fopenMode = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.File.fopenMode",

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
        // mode
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("mode");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.connectionMandatory = false;
        port.userData.docString = "Open mode, ie. \"r\", \"w\", \"a\". Unconnected = \"r\".";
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
        // fileRef
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("fileRef");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "FILE*";
        port.userData.docString = "File reference, pass it to read/write nodes and close it by File.fclose.";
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
        // Label
        shape = this.canvas.paper.text(0,0,"o");
        shape.attr({"x":33,"y":22,"text-anchor":"middle","text":"o","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"File");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"File","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"open");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"open","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>fopenMode(fileName, mode)</b> - HwRaspiZero.File.fopenMode<br/>Opens file with given mode: \"r\" read, \"w\" write (new/empty file), \"a\" append, \"r+\" read and write. On error prints message and returns null (python None).<ul><li><i>fileName</i> - Path to file.</li><li><i>mode</i> - Open mode, ie. \"r\", \"w\", \"a\". Unconnected = \"r\".</li><li><i>fileRef</i> (output) - File reference, pass it to read/write nodes and close it by File.fclose.</li></ul><i>Tip:</i> File.fopen always opens \"w+\" (overwrites file), use this node to read or append.<br/><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["fileName", "mode"],
    raspiOptionalInputs: ["mode"],
    raspiOutput: "fileRef",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "[](const std::string& n, const std::string& m){ FILE* f = fopen(n.c_str(), m.c_str()); if (!f) perror((\"GraphLang File.open \" + n).c_str()); return f; }({fileName}, {mode})", "requires": ["mode"]}, {"code": "[](const std::string& n){ FILE* f = fopen(n.c_str(), \"r\"); if (!f) perror((\"GraphLang File.open \" + n).c_str()); return f; }({fileName})", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_file_open({fileName}, {mode})", "requires": ["mode"]}, {"code": "graphlang_file_open({fileName}, \"r\")", "requires": []}],
    raspiCppImports: ["#include <cstdio>", "#include <string>", "#include <vector>", "#include <fstream>", "#include <sstream>", "#include <filesystem>", "#include <algorithm>", "#include <system_error>"],
    raspiPythonImports: ["import os", "import sys"],
    raspiCppHelper: "",
    raspiPythonHelper: "# GraphLang HwRaspiZero file helpers, errors are printed and default value returned (same as C++ nodes)\ndef graphlang_file_open(file_name, mode):\n    try:\n        return open(file_name, mode)\n    except OSError as e:\n        print(\"GraphLang File.open\", file_name, e, file=sys.stderr)\n        return None\n\ndef graphlang_file_write_line(file_ref, text):\n    if file_ref is not None:\n        file_ref.write(str(text) + \"\\n\")\n\ndef graphlang_file_read_line(file_ref):\n    if file_ref is None:\n        return \"\"\n    return file_ref.readline().rstrip(\"\\r\\n\")\n\ndef graphlang_file_eof(file_ref):\n    if file_ref is None:\n        return True\n    position = file_ref.tell()\n    if file_ref.read(1) == \"\":\n        return True\n    file_ref.seek(position)\n    return False\n\ndef graphlang_file_read_all(file_name):\n    try:\n        with open(file_name, \"r\", newline=\"\") as file_ref:\n            return file_ref.read()\n    except OSError as e:\n        print(\"GraphLang File.readAll\", file_name, e, file=sys.stderr)\n        return \"\"\n\ndef graphlang_file_write_all(file_name, content, mode):\n    try:\n        with open(file_name, mode, newline=\"\") as file_ref:\n            file_ref.write(str(content))\n        return True\n    except OSError as e:\n        print(\"GraphLang File.write\", file_name, e, file=sys.stderr)\n        return False\n\ndef graphlang_file_remove(path):\n    try:\n        os.remove(path)\n        return True\n    except OSError:\n        return False\n\ndef graphlang_file_list_dir(path):\n    try:\n        return sorted(os.listdir(path))\n    except OSError as e:\n        print(\"GraphLang File.listDir\", path, e, file=sys.stderr)\n        return []\n\ndef graphlang_file_mkdir(path):\n    try:\n        os.makedirs(path, exist_ok=True)\n    except OSError as e:\n        print(\"GraphLang File.mkdir\", path, e, file=sys.stderr)\n    return os.path.isdir(path)\n",

});
