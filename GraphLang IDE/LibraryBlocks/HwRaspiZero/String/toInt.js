/**
 *  @author LuboJ
 *  @description toInt(text)
 *  Converts text to integer, invalid text gives 0 (C atoi).
 *  C++: std::atoi(std::string({text}).c_str())
 *  python: graphlang_str_to_int({text})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} text - input port, Text with number.
 *  @returns {int} value - output port, Integer value.
 */
HwRaspiZero.String.toInt = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.String.toInt",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // text
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("text");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Text with number.";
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
        // value
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("value");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.docString = "Integer value.";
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
        shape = this.canvas.paper.path('M28,18L72,18L72,40L28,40Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,"\"1\">1");
        shape.attr({"x":50,"y":29,"text-anchor":"middle","text":"\"1\">1","font-size":10,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"String");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"String","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"toInt");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"toInt","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>toInt(text)</b> - HwRaspiZero.String.toInt<br/>Converts text to integer, invalid text gives 0 (C atoi).<ul><li><i>text</i> - Text with number.</li><li><i>value</i> (output) - Integer value.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["text"],
    raspiOptionalInputs: [],
    raspiOutput: "value",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "std::atoi(std::string({text}).c_str())", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_str_to_int({text})", "requires": []}],
    raspiCppImports: ["#include <string>", "#include <vector>", "#include <algorithm>", "#include <cctype>", "#include <cstdlib>", "#include <cstdio>"],
    raspiPythonImports: [],
    raspiCppHelper: "",
    raspiPythonHelper: "# GraphLang HwRaspiZero string conversion helpers, invalid text gives 0 like C atoi()/atof()\ndef graphlang_str_to_int(text):\n    try:\n        return int(float(str(text).strip()))\n    except ValueError:\n        return 0\n\ndef graphlang_str_to_double(text):\n    try:\n        return float(str(text).strip())\n    except ValueError:\n        return 0.0\n",

});
