/**
 *  @author LuboJ
 *  @description split(text, delimiter)
 *  Splits string by delimiter into array of strings (ie. CSV line by ",").
 *  C++: [](const std::string& v, const std::string& d){ std::vector<std::string> r; if (d.empty()){ r.push_back(v); return r; } size_t p = 0, n; while ((n = v.find(d, p)) != std::string::npos){ r.push_back(v.substr(p, n - p)); p = n + d.size(); } r.push_back(v.substr(p)); return r; }({text}, {delimiter})
 *  python: ({text}.split({delimiter}) if len({delimiter}) > 0 else [{text}])
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} text - input port, Input string.
 *  @param {string} delimiter - input port, Separator.
 *  @returns {vector<string>} parts - output port, Array of parts.
 */
HwRaspiZero.String.split = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.String.split",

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
        port.userData.docString = "Input string.";
        // delimiter
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("delimiter");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Separator.";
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
        // parts
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("parts");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "vector<string>";
        port.userData.docString = "Array of parts.";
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
        shape = this.canvas.paper.path('M28,18L72,18L72,40L28,40Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,"a|b");
        shape.attr({"x":50,"y":29,"text-anchor":"middle","text":"a|b","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"String");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"String","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"split");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"split","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>split(text, delimiter)</b> - HwRaspiZero.String.split<br/>Splits string by delimiter into array of strings (ie. CSV line by \",\").<ul><li><i>text</i> - Input string.</li><li><i>delimiter</i> - Separator.</li><li><i>parts</i> (output) - Array of parts.</li></ul><i>Tip:</i> Get one part by ArrayIndex, count of parts by ArraySize.<br/><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["text", "delimiter"],
    raspiOptionalInputs: [],
    raspiOutput: "parts",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "[](const std::string& v, const std::string& d){ std::vector<std::string> r; if (d.empty()){ r.push_back(v); return r; } size_t p = 0, n; while ((n = v.find(d, p)) != std::string::npos){ r.push_back(v.substr(p, n - p)); p = n + d.size(); } r.push_back(v.substr(p)); return r; }({text}, {delimiter})", "requires": []}],
    raspiPythonTemplates: [{"code": "({text}.split({delimiter}) if len({delimiter}) > 0 else [{text}])", "requires": []}],
    raspiCppImports: ["#include <string>", "#include <vector>", "#include <algorithm>", "#include <cctype>", "#include <cstdlib>", "#include <cstdio>"],
    raspiPythonImports: [],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});
