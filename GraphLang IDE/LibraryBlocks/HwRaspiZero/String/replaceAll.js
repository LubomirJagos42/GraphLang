/**
 *  @author LuboJ
 *  @description replaceAll(text, find, replaceWith)
 *  Replaces every occurrence of find in text by replaceWith.
 *  C++: [](std::string v, const std::string& f, const std::string& r){ if (f.empty()) return v; size_t p = 0; while ((p = v.find(f, p)) != std::string::npos){ v.replace(p, f.size(), r); p += r.size(); } return v; }({text}, {find}, {replaceWith})
 *  python: {text}.replace({find}, {replaceWith})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} text - input port, Input string.
 *  @param {string} find - input port, String to replace.
 *  @param {string} replaceWith - input port, New string.
 *  @returns {string} result - output port, Result string.
 */
HwRaspiZero.String.replaceAll = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.String.replaceAll",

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
        // find
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 40.000000));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("find");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.connectionMandatory = true;
        port.userData.docString = "String to replace.";
        // replaceWith
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 60.000000));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("replaceWith");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.connectionMandatory = true;
        port.userData.docString = "New string.";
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
        port.userData.docString = "Result string.";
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
        shape = this.canvas.paper.text(0,0,"a>b");
        shape.attr({"x":50,"y":29,"text-anchor":"middle","text":"a>b","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"String");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"String","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"replace");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"replace","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>replaceAll(text, find, replaceWith)</b> - HwRaspiZero.String.replaceAll<br/>Replaces every occurrence of find in text by replaceWith.<ul><li><i>text</i> - Input string.</li><li><i>find</i> - String to replace.</li><li><i>replaceWith</i> - New string.</li><li><i>result</i> (output) - Result string.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["text", "find", "replaceWith"],
    raspiOptionalInputs: [],
    raspiOutput: "result",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "[](std::string v, const std::string& f, const std::string& r){ if (f.empty()) return v; size_t p = 0; while ((p = v.find(f, p)) != std::string::npos){ v.replace(p, f.size(), r); p += r.size(); } return v; }({text}, {find}, {replaceWith})", "requires": []}],
    raspiPythonTemplates: [{"code": "{text}.replace({find}, {replaceWith})", "requires": []}],
    raspiCppImports: ["#include <string>", "#include <vector>", "#include <algorithm>", "#include <cctype>", "#include <cstdlib>", "#include <cstdio>"],
    raspiPythonImports: [],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});
