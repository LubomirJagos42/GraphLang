/**
 *  @author LuboJ
 *  @description substring(text, start, length)
 *  Returns part of string starting at index start (0 is first character) with given length, negative length means up to end.
 *  C++: [](const std::string& v, int p, int n){ if (p < 0) p = 0; if (p >= (int)v.size()) return std::string(); return v.substr(p, n < 0 ? std::string::npos : (size_t)n); }({text}, {start}, {length})
 *  python: ({text}[max({start}, 0):] if {length} < 0 else {text}[max({start}, 0):max({start}, 0) + {length}])
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} text - input port, Input string.
 *  @param {int} start - input port, Start index, 0 based.
 *  @param {int} length - input port, Count of characters, -1 = to end.
 *  @returns {string} result - output port, Substring.
 */
HwRaspiZero.String.substring = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.String.substring",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // text
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 20.000000));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("text");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Input string.";
        // start
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 40.000000));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("start");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Start index, 0 based.";
        // length
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 60.000000));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("length");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Count of characters, -1 = to end.";
        // errorIn
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 80.000000));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#F3D957");
        port.setName("errorIn");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "errorDatatype";
        port.userData.connectionMandatory = false;
        port.userData.docString = "Error/order input, connect errorOut of node which must run before this one.";
        // result
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 20.000000));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("result");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.docString = "Substring.";
        // errorOut
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 80.000000));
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
        shape = this.canvas.paper.path('M0,12L20,12');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,24L20,24');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,36L20,36');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,48L20,48');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,12L100,12');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,48L100,48');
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
        shape = this.canvas.paper.text(0,0,"sub");
        shape.attr({"x":50,"y":29,"text-anchor":"middle","text":"sub","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"String");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"String","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"substring");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"substring","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>substring(text, start, length)</b> - HwRaspiZero.String.substring<br/>Returns part of string starting at index start (0 is first character) with given length, negative length means up to end.<ul><li><i>text</i> - Input string.</li><li><i>start</i> - Start index, 0 based.</li><li><i>length</i> - Count of characters, -1 = to end.</li><li><i>result</i> (output) - Substring.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["text", "start", "length"],
    raspiOptionalInputs: [],
    raspiOutput: "result",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "[](const std::string& v, int p, int n){ if (p < 0) p = 0; if (p >= (int)v.size()) return std::string(); return v.substr(p, n < 0 ? std::string::npos : (size_t)n); }({text}, {start}, {length})", "requires": []}],
    raspiPythonTemplates: [{"code": "({text}[max({start}, 0):] if {length} < 0 else {text}[max({start}, 0):max({start}, 0) + {length}])", "requires": []}],
    raspiCppImports: ["#include <string>", "#include <vector>", "#include <algorithm>", "#include <cctype>", "#include <cstdlib>", "#include <cstdio>"],
    raspiPythonImports: [],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});
