/**
 *  @author LuboJ
 *  @description Arduino bitSet() - Returns copy of number with bit set to 1.
 *  C++: out = value; bitSet(out, bit)
 *  Translation (C++ and python) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {long} value - input port
 *  @param {int} bit - input port
 *  @returns {long} result - output port
 */
HwArduino.Bits.bitSet = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Bits.bitSet",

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
        port.userData.docString = "Number with bit set to 1.";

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
        shape = this.canvas.paper.text(0,0,'0');
        shape.attr({"x":39.5,"y":29.0,"text-anchor":"middle","text":"0","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Rectangle
        shape = this.canvas.paper.path('M45,21L54,21L54,35L45,35Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#7CC67C","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'1');
        shape.attr({"x":49.5,"y":29.0,"text-anchor":"middle","text":"1","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Rectangle
        shape = this.canvas.paper.path('M55,21L64,21L64,35L55,35Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'0');
        shape.attr({"x":59.5,"y":29.0,"text-anchor":"middle","text":"0","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Bits');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Bits","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'bitSet');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"bitSet","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>bitSet(value, bit)</b> - HwArduino.Bits.bitSet<br/>Returns copy of number with bit set to 1.<ul><li><i>value</i> - Original number.</li><li><i>bit</i> - Bit position, 0 is least significant (rightmost) bit.</li><li><i>result</i> - Number with bit set to 1.</li></ul><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["value", "bit"],
    arduinoOptionalInputs: [],
    arduinoOutput: "result",
    arduinoErrorPorts: [],
    arduinoCppTemplates: [{"code": "{out} = {value}; bitSet({out}, {bit})", "requires": []}],
    arduinoPythonTemplates: [{"code": "({value} | (1 << {bit}))", "requires": []}],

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
