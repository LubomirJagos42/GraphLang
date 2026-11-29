/**
 *  @author LuboJ
 *  @description readLine()
 *  Waits until user writes line into console (stdin) and returns it without new line.
 *  C++: std::getline(std::cin, {out})
 *  python: {out} = input()
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @returns {string} line - output port, Text written by user.
 */
HwRaspiZero.Console.readLine = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.Console.readLine",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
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
        port.userData.docString = "Text written by user.";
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
        shape = this.canvas.paper.path('M28,17L72,17L72,41L28,41Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,"?_");
        shape.attr({"x":46,"y":29,"text-anchor":"middle","text":"?_","font-size":11,"stroke":"none","fill":"#33FF33","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"Console");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Console","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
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

    docString: "<b>readLine()</b> - HwRaspiZero.Console.readLine<br/>Waits until user writes line into console (stdin) and returns it without new line.<ul><li><i>line</i> (output) - Text written by user.</li></ul><i>Tip:</i> Combine with String.toInt / String.toDouble to read numbers.<br/><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: [],
    raspiOptionalInputs: [],
    raspiOutput: "line",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "std::getline(std::cin, {out})", "noOut": "{ std::string graphlangIgnoredLine; std::getline(std::cin, graphlangIgnoredLine); }", "requires": []}],
    raspiPythonTemplates: [{"code": "{out} = input()", "noOut": "input()", "requires": []}],
    raspiCppImports: ["#include <iostream>", "#include <string>"],
    raspiPythonImports: [],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});
