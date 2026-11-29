/**
 *  @author LuboJ
 *  @description Arduino shiftOut() - Shifts out byte one bit at a time on dataPin with clock pulse on clockPin, bitOrder MSBFIRST or LSBFIRST (see HwArduino.IO.Constants.BitOrder).
 *  C++: shiftOut(dataPin, clockPin, bitOrder, value)
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ (Arduino only, python gets comment)) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} dataPin - input port
 *  @param {int} clockPin - input port
 *  @param {int} bitOrder - input port
 *  @param {int} value - input port
 */
HwArduino.IO.Advanced.shiftOut = HwArduino.CommonParent.extend({

    NAME: "HwArduino.IO.Advanced.shiftOut",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // dataPin
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 16.666667));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("dataPin");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Pin connected to serial data input of shift register (74HC595 DS).";
        // clockPin
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("clockPin");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Pin toggled for every bit (74HC595 SH_CP / clock).";
        // bitOrder
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 50.0));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("bitOrder");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "MSBFIRST or LSBFIRST (BitOrder selector).";
        // value
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 66.666667));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("value");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Byte 0..255 to shift out.";
        // errorIn
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 83.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#F3D957");
        port.setName("errorIn");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "errorDatatype";
        port.userData.connectionMandatory = false;
        port.userData.docString = "Error/order input, connect errorOut of node which must run before this one.";
        // errorOut
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 83.333333));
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
        shape = this.canvas.paper.path('M0,10L20,10');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,20L20,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,30L20,30');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,40L20,40');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,50L20,50');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,50L100,50');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M27,21L36,21L36,35L27,35Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'1');
        shape.attr({"x":31.5,"y":29.0,"text-anchor":"middle","text":"1","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Rectangle
        shape = this.canvas.paper.path('M37,21L46,21L46,35L37,35Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'0');
        shape.attr({"x":41.5,"y":29.0,"text-anchor":"middle","text":"0","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Rectangle
        shape = this.canvas.paper.path('M47,21L56,21L56,35L47,35Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'1');
        shape.attr({"x":51.5,"y":29.0,"text-anchor":"middle","text":"1","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Line
        shape = this.canvas.paper.path('M58,28L72,28');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M68,24L72,28L68,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Advanced');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Advanced","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'shiftOut');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"shiftOut","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOgAAACICAYAAADtXaciAAAQAElEQVR4AeydCZQU1dXHbxMURVk0Iossw47yBTW4GyCCGMSEHRSBBI0nHDVBJHpAQDZBCBLjEhEUBdQjQdlXWWQREJWoiKKEXVZliUDABZjur36vp3qqm+nu6pnu6e3Omdev3lrv/av+de+779WrEj79UwQUgZRFoITonyKgCKQsAkrQlL002jBFQEQJqneBIpDCCChBk3dx9MyKQFQElKBRIdIMikDyEFCCJg97PbMiEBWBjCbo1VdfLeoyH4Ood3kaZ8hogqbxddGmJxaBtKk9Kwj66aefirrMwyBtWFaEhmYFQYuAjxZVBJKKgBI0qfDryRWByAgoQSPjo6mKQFIRyECCJhVPPbkiEFcElKBxhVMrUwTii4ASNL54am2KQFwRUILGFU6tTBGILwJK0PjimeW1affjjUBEgk6bNi3e50v7+j788EMpV66ccRzH2iEWTPz85z+Xv//977EWzZj89913n9SrV0+++eabjOlTojoSkaB//etfpUWLFqJEzYd/4cKF4vP55PTp0/Kvf/3LHOen6pEiEF8EIhKUU/3nP/8RJSpIiBw8eFDmzJkjzZs3N27FihVy6NAhf6L+KgIJQCAqQTnnebXqixJVZMOGDbJlyxb5zW9+I+3atTOYrFq1CojUKQIJQcAVQWtNeUeq9B8jpWrWMzdlNkrUM2fOyBtvvCHnn3++3HDDDfKrX/1KLrroInn99dflhx9+KPDirFu3Tpo1a2bKXHzxxfLss8/KqVOngvIOGTJESpcuLcuXLw+KJ8AYl/EueBNGtV6zZo0ZdpQtW9bUS3saN24ss2fPFtLJh2Ocd9ttt8nmzZule/fucsEFF5j85F25cmVQXvLn5ubKjBkz5MorrzT5yN++fXvZunUryQEXmo/z00f6GsiUd3Dy5EkZNGiQVK5c2dRJvtD68rKqFwYBVwSVXK+Ub9VRak9aJJX7/S0ribp3715Zu3at3HzzzdKgQQPJycmR66+/3sRBglB858+fL7feeqt8/fXXMnbsWHnqqafkpZdeksGDBweRo3Xr1nLOOefIggULQqsQxrter1c6duxo0iZNmiQtW7aUw4cPm/refPNN6du3r9C2bt26nUVyyNCqVSs5evSovPLKK8LDgLx33HFHUF7G07179zZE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",

    jsonDocument: [],

    docString: "<b>shiftOut(dataPin, clockPin, bitOrder, value)</b> - HwArduino.IO.Advanced.shiftOut<br/>Shifts out byte one bit at a time on dataPin with clock pulse on clockPin, bitOrder MSBFIRST or LSBFIRST (see HwArduino.IO.Constants.BitOrder).<ul><li><i>dataPin</i> - Pin connected to serial data input of shift register (74HC595 DS).</li><li><i>clockPin</i> - Pin toggled for every bit (74HC595 SH_CP / clock).</li><li><i>bitOrder</i> - MSBFIRST or LSBFIRST (BitOrder selector).</li><li><i>value</i> - Byte 0..255 to shift out.</li></ul><i>Tip:</i> 74HC595: latch pin LOW, shiftOut, latch pin HIGH. Set data and clock pins as OUTPUT.<br/><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["dataPin", "clockPin", "bitOrder", "value"],
    arduinoOptionalInputs: [],
    arduinoOutput: null,
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "shiftOut({dataPin}, {clockPin}, {bitOrder}, {value})", "requires": []}],
    arduinoPythonTemplates: null,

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
