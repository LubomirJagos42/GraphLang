/**
 *  @author LuboJ
 *  @description Arduino bitClear() - Returns copy of number with bit cleared to 0.
 *  C++: out = value; bitClear(out, bit)
 *  Translation (C++ and python) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {long} value - input port
 *  @param {int} bit - input port
 *  @returns {long} result - output port
 */
HwArduino.Bits.bitClear = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Bits.bitClear",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // value
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("value");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "long";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Original number.";
        // bit
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 73.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("bit");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Bit position, 0 is least significant (rightmost) bit.";
        // result
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("result");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "long";
        port.userData.docString = "Number with bit cleared to 0.";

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
        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M35,21L44,21L44,35L35,35Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'1');
        shape.attr({"x":39.5,"y":29.0,"text-anchor":"middle","text":"1","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Rectangle
        shape = this.canvas.paper.path('M45,21L54,21L54,35L45,35Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#E88A80","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'0');
        shape.attr({"x":49.5,"y":29.0,"text-anchor":"middle","text":"0","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Rectangle
        shape = this.canvas.paper.path('M55,21L64,21L64,35L55,35Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'1');
        shape.attr({"x":59.5,"y":29.0,"text-anchor":"middle","text":"1","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Bits');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Bits","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'bitClear');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"bitClear","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>bitClear(value, bit)</b> - HwArduino.Bits.bitClear<br/>Returns copy of number with bit cleared to 0.<ul><li><i>value</i> - Original number.</li><li><i>bit</i> - Bit position, 0 is least significant (rightmost) bit.</li><li><i>result</i> - Number with bit cleared to 0.</li></ul><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["value", "bit"],
    arduinoOptionalInputs: [],
    arduinoOutput: "result",
    arduinoErrorPorts: [],
    arduinoCppTemplates: [{"code": "{out} = {value}; bitClear({out}, {bit})", "requires": []}],
    arduinoPythonTemplates: [{"code": "({value} & ~(1 << {bit}))", "requires": []}],

    /**
     * @description C++ translation, generated by HwArduino.CommonParent.arduinoTranslate() from arduinoCppTemplates.
     * @returns {string} C++ code
     */
    translateToCppCode: function(){
        return this.arduinoTranslate("cpp");
    },

    /**
     * @description Python translation, generated by HwArduino.CommonParent.arduinoTranslate() from arduinoPythonTemplates.
     * @returns {string} python code (not indented)
     */
    translateToPythonCode: function(funcParams){
        return this.arduinoTranslate("python");
    },

});
