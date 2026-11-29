/**
 *  @author LuboJ
 *  @description Arduino highByte() - Returns high order (leftmost) byte of word.
 *  C++: highByte(value)
 *  Translation (C++ and python) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} value - input port
 *  @returns {int} result - output port
 */
HwArduino.Bits.highByte = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Bits.highByte",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // value
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("value");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "16 bit number (word, int).";
        // result
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 53.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("result");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.docString = "Upper byte 0..255.";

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
        shape = this.canvas.paper.path('M0,32L20,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,32L100,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M31,21L49,21L49,35L31,35Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#37B1DE","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'H');
        shape.attr({"x":40.0,"y":29.0,"text-anchor":"middle","text":"H","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Rectangle
        shape = this.canvas.paper.path('M50,21L68,21L68,35L50,35Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'L');
        shape.attr({"x":59.0,"y":29.0,"text-anchor":"middle","text":"L","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Bits');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Bits","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'highByte');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"highByte","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>highByte(value)</b> - HwArduino.Bits.highByte<br/>Returns high order (leftmost) byte of word.<ul><li><i>value</i> - 16 bit number (word, int).</li><li><i>result</i> - Upper byte 0..255.</li></ul><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["value"],
    arduinoOptionalInputs: [],
    arduinoOutput: "result",
    arduinoErrorPorts: [],
    arduinoCppTemplates: [{"code": "highByte({value})", "requires": []}],
    arduinoPythonTemplates: [{"code": "(({value} >> 8) & 0xFF)", "requires": []}],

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
