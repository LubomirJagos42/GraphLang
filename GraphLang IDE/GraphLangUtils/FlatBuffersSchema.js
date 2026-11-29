/**
 *  @author LuboJ
 *  @namespace GraphLang.Utils.FlatBuffers
 *  @description FlatBuffers support for GraphLang (used by GraphLang.FlatBuffers.Serialize / Deserialize nodes).
 *
 *  Flow:
 *      1. node takes datatype of wire (scalar, std::string, std::vector<T>, std::complex<T>, cluster) and builds type descriptor (buildTypeDescriptor())
 *      2. descriptor is converted into FlatBuffers schema .fbs (buildSchema()), every schema has its own namespace GraphLangFB.<schemaName>
 *         so different schemas never collide in C++ when included together
 *      3. during code translation nodes register schema (registerSchema()), registry is cleared at start of each translation
 *         (initTranslateToCppBuffers / initTranslateToPythonBuffers)
 *      4. compile requests (C++ compileProject/runProject, python compileProjectPython) send registered schemas as POST
 *         param "flatbufferSchemas" (hex JSON), PHP server writes <schema>.fbs into project folder and runs flatc
 *         (--cpp --python --gen-object-api), result: <schema>_generated.h and <schema>_generated.py next to main.cpp / main.py
 *      5. generated GraphLang code uses flatc object API (<Table>T native objects) and small helper functions generated here
 *         to copy values between GraphLang wire variables and FlatBuffers objects
 *
 *  Field names in .fbs are lowercase snake_case made from GraphLang labels, flatc python object API uses lowerCamel
 *  names for them (my_value -> myValue), this is computed here in same way.
 */
GraphLang.Utils.FlatBuffers = {};

GraphLang.Utils.FlatBuffers.NAMESPACE = "GraphLangFB";

/**
 *  @description GraphLang/C++ scalar datatype -> FlatBuffers type, C++ type used in flatc generated code, python cast function
 */
GraphLang.Utils.FlatBuffers.SCALAR_TYPES = {
    "bool":               {fb: "bool",   cpp: "bool",     py: "bool",  pyDefault: "False"},
    "char":               {fb: "byte",   cpp: "int8_t",   py: "int",   pyDefault: "0"},
    "signed char":        {fb: "byte",   cpp: "int8_t",   py: "int",   pyDefault: "0"},
    "int8_t":             {fb: "byte",   cpp: "int8_t",   py: "int",   pyDefault: "0"},
    "unsigned char":      {fb: "ubyte",  cpp: "uint8_t",  py: "int",   pyDefault: "0"},
    "uint8_t":            {fb: "ubyte",  cpp: "uint8_t",  py: "int",   pyDefault: "0"},
    "byte":               {fb: "ubyte",  cpp: "uint8_t",  py: "int",   pyDefault: "0"},
    "short":              {fb: "short",  cpp: "int16_t",  py: "int",   pyDefault: "0"},
    "int16_t":            {fb: "short",  cpp: "int16_t",  py: "int",   pyDefault: "0"},
    "unsigned short":     {fb: "ushort", cpp: "uint16_t", py: "int",   pyDefault: "0"},
    "uint16_t":           {fb: "ushort", cpp: "uint16_t", py: "int",   pyDefault: "0"},
    "int":                {fb: "int",    cpp: "int32_t",  py: "int",   pyDefault: "0"},
    "int32":              {fb: "int",    cpp: "int32_t",  py: "int",   pyDefault: "0"},
    "int32_t":            {fb: "int",    cpp: "int32_t",  py: "int",   pyDefault: "0"},
    "errorDatatype":      {fb: "int",    cpp: "int32_t",  py: "int",   pyDefault: "0"},
    "polymorphic":        {fb: "int",    cpp: "int32_t",  py: "int",   pyDefault: "0"},
    "unsigned int":       {fb: "uint",   cpp: "uint32_t", py: "int",   pyDefault: "0"},
    "uint":               {fb: "uint",   cpp: "uint32_t", py: "int",   pyDefault: "0"},
    "uint32_t":           {fb: "uint",   cpp: "uint32_t", py: "int",   pyDefault: "0"},
    "long":               {fb: "long",   cpp: "int64_t",  py: "int",   pyDefault: "0"},
    "long long":          {fb: "long",   cpp: "int64_t",  py: "int",   pyDefault: "0"},
    "int64_t":            {fb: "long",   cpp: "int64_t",  py: "int",   pyDefault: "0"},
    "unsigned long":      {fb: "ulong",  cpp: "uint64_t", py: "int",   pyDefault: "0"},
    "unsigned long long": {fb: "ulong",  cpp: "uint64_t", py: "int",   pyDefault: "0"},
    "uint64_t":           {fb: "ulong",  cpp: "uint64_t", py: "int",   pyDefault: "0"},
    "size_t":             {fb: "ulong",  cpp: "uint64_t", py: "int",   pyDefault: "0"},
    "float":              {fb: "float",  cpp: "float",    py: "float", pyDefault: "0.0"},
    "numeric":            {fb: "float",  cpp: "float",    py: "float", pyDefault: "0.0"},
    "double":             {fb: "double", cpp: "double",   py: "float", pyDefault: "0.0"},
};

GraphLang.Utils.FlatBuffers.STRING_TYPES = ["std::string", "string", "String", "char*", "const char*", "std::wstring"];

/**
 *  @description names which cannot be used as field names (C++, python and flatbuffers keywords), such field gets suffix _v
 */
GraphLang.Utils.FlatBuffers.RESERVED_NAMES = [
    "and","as","assert","async","await","break","class","continue","def","del","elif","else","except","false","finally","for","from","global",
    "if","import","in","is","lambda","none","nonlocal","not","or","pass","raise","return","true","try","while","with","yield",
    "auto","bool","case","catch","char","const","default","delete","do","double","enum","explicit","export","extern","float","friend","goto",
    "inline","int","long","mutable","namespace","new","nullptr","operator","private","protected","public","register","short","signed",
    "sizeof","static","struct","switch","template","this","throw","typedef","typename","union","unsigned","using","virtual","void",
    "volatile","table","root_type","include","attribute","file_identifier","file_extension","rpc_service","string","byte","ubyte",
    "ushort","uint","ulong","self","builder"
];

/*****************************************************************************************************************************************
 *  Schema registry - filled during translation, sent to server with compile request
 *****************************************************************************************************************************************/

GraphLang.Utils.FlatBuffers.registeredSchemas = {};

/**
 *  @method resetSchemas
 *  @memberOf GraphLang.Utils.FlatBuffers
 *  @description Clear registered schemas, called at start of code translation.
 */
GraphLang.Utils.FlatBuffers.resetSchemas = function(){
    GraphLang.Utils.FlatBuffers.registeredSchemas = {};
}

/**
 *  @method registerSchema
 *  @memberOf GraphLang.Utils.FlatBuffers
 *  @param {Object} schemaInfo - result of buildSchema()
 *  @returns {string|null} null when OK, error message when there is already different schema with same name
 */
GraphLang.Utils.FlatBuffers.registerSchema = function(schemaInfo){
    let registered = GraphLang.Utils.FlatBuffers.registeredSchemas[schemaInfo.schemaName];
    if (registered && registered.fbs !== schemaInfo.fbs){
        return `FlatBuffers schema "${schemaInfo.schemaName}" is used for two different datatypes, set different schema names on nodes`;
    }
    GraphLang.Utils.FlatBuffers.registeredSchemas[schemaInfo.schemaName] = {name: schemaInfo.schemaName, fbs: schemaInfo.fbs};
    return null;
}

/**
 *  @method getSchemasList
 *  @memberOf GraphLang.Utils.FlatBuffers
 *  @returns {Object[]} [{name, fbs}, ...]
 */
GraphLang.Utils.FlatBuffers.getSchemasList = function(){
    return Object.values(GraphLang.Utils.FlatBuffers.registeredSchemas);
}

/**
 *  @method getPostParams
 *  @memberOf GraphLang.Utils.FlatBuffers
 *  @returns {string[]} POST params ["flatbufferSchemas", <hex JSON>] or empty array when no schema is used
 */
GraphLang.Utils.FlatBuffers.getPostParams = function(){
    let schemas = GraphLang.Utils.FlatBuffers.getSchemasList();
    if (schemas.length === 0) return [];
    return ["flatbufferSchemas", GraphLang.Utils.toHex(JSON.stringify(schemas))];
}

/*****************************************************************************************************************************************
 *  Names
 *****************************************************************************************************************************************/

/**
 *  @method toFieldName
 *  @memberOf GraphLang.Utils.FlatBuffers
 *  @param {string} label - GraphLang label (cluster item name)
 *  @returns {string} lowercase snake_case FlatBuffers field name
 */
GraphLang.Utils.FlatBuffers.toFieldName = function(label){
    let name = String(label || "value");
    name = name.replace(/([a-z0-9])([A-Z])/g, "$1_$2").toLowerCase();
    name = name.replace(/[^a-z0-9_]/g, "_").replace(/_+/g, "_").replace(/^_+|_+$/g, "");
    if (name === "") name = "value";
    if (/^[0-9]/.test(name)) name = "f_" + name;
    if (GraphLang.Utils.FlatBuffers.RESERVED_NAMES.indexOf(name) > -1) name = name + "_v";
    return name;
}

/**
 *  @method toPythonFieldName
 *  @memberOf GraphLang.Utils.FlatBuffers
 *  @param {string} fieldName - snake_case field name
 *  @returns {string} attribute name used by flatc python object API (lowerCamel), ie. my_value_2 -> myValue2
 */
GraphLang.Utils.FlatBuffers.toPythonFieldName = function(fieldName){
    let parts = fieldName.split("_").filter(p => p.length > 0);
    let result = parts.length > 0 ? parts[0] : fieldName;
    for (let k = 1; k < parts.length; k++){
        result += parts[k].charAt(0).toUpperCase() + parts[k].substring(1);
    }
    return result;
}

/**
 *  @method toTypeName
 *  @memberOf GraphLang.Utils.FlatBuffers
 *  @param {string} label
 *  @returns {string} PascalCase identifier usable as table/schema name
 */
GraphLang.Utils.FlatBuffers.toTypeName = function(label){
    let name = String(label || "").replace(/[^A-Za-z0-9_]/g, "_").replace(/_+/g, "_").replace(/^_+|_+$/g, "");
    if (name === "") name = "Data";
    if (/^[0-9]/.test(name)) name = "T_" + name;
    name = name.charAt(0).toUpperCase() + name.substring(1);
    return name;
}

/*****************************************************************************************************************************************
 *  Wire datatype -> type descriptor
 *****************************************************************************************************************************************/

/**
 *  @method getWireDatatype
 *  @memberOf GraphLang.Utils.FlatBuffers
 *  @param {draw2d.Connection} wire
 *  @returns {string} datatype of wire source (same logic as translators use for wire declaration)
 */
GraphLang.Utils.FlatBuffers.getWireDatatype = function(wire){
    let datatype = "";
    try{
        let source = wire.getSource();
        let sourceParent = source.getParent();
        if (sourceParent && sourceParent.NAME.toLowerCase().search('tunnel') > -1 && sourceParent.getDatatype){
            datatype = sourceParent.getDatatype();
        }else if (source.getDatatype){
            datatype = source.getDatatype();
        }else if (sourceParent && sourceParent.getConnectedCluster && sourceParent.getConnectedCluster()){
            datatype = sourceParent.getConnectedCluster().getDatatype();
        }else if (source.getUserData()){
            datatype = source.getUserData().datatype;
        }
    }catch(e){
        datatype = "";
    }
    return datatype ? String(datatype) : "";
}

/**
 *  @method findClusterByDatatype
 *  @memberOf GraphLang.Utils.FlatBuffers
 *  @param {string} datatype - cluster datatype ie. clusterDatatype_<id>_<label>
 *  @param {draw2d.Canvas} canvas
 *  @param {draw2d.Connection} wire - optional, wire source is checked first
 *  @returns {Object|null} cluster figure
 */
GraphLang.Utils.FlatBuffers.findClusterByDatatype = function(datatype, canvas, wire = null){
    let isCluster = (obj) => obj && obj.NAME && obj.NAME.toLowerCase().search("clusterdatatype") > -1 && typeof obj.getItemNamesDatatypesIndexes === "function";

    if (wire){
        try{
            let sourceParent = wire.getSource().getParent();
            if (isCluster(sourceParent) && sourceParent.getDatatype() === datatype) return sourceParent;
            if (sourceParent.getConnectedCluster){
                let connectedCluster = sourceParent.getConnectedCluster();
                if (isCluster(connectedCluster) && connectedCluster.getDatatype() === datatype) return connectedCluster;
            }
        }catch(e){}
    }

    let found = null;
    if (canvas){
        canvas.getFigures().each(function(figureIndex, figureObj){
            if (found === null && isCluster(figureObj) && figureObj.getDatatype() === datatype) found = figureObj;
        });
    }
    return found;
}

/**
 *  @method normalizeDatatype
 *  @memberOf GraphLang.Utils.FlatBuffers
 *  @param {string} datatype
 *  @returns {string} datatype without const, &, extra spaces
 */
GraphLang.Utils.FlatBuffers.normalizeDatatype = function(datatype){
    let dt = String(datatype || "").trim();
    dt = dt.replace(/^const\s+/, "").replace(/&$/, "").trim();
    dt = dt.replace(/\s+/g, " ").replace(/\s*<\s*/g, "<").replace(/\s*>\s*/g, ">").replace(/\s*,\s*/g, ",").replace(/\s*\*/g, "*");
    return dt;
}

/**
 *  @method buildTypeDescriptor
 *  @memberOf GraphLang.Utils.FlatBuffers
 *  @param {string} datatype - GraphLang/C++ datatype of wire
 *  @param {Object} context - {canvas, wire, errors: [], depth}
 *  @returns {Object} descriptor {kind: "scalar"|"string"|"vector"|"complex"|"cluster"|"unknown", cppType, ...}
 */
GraphLang.Utils.FlatBuffers.buildTypeDescriptor = function(datatype, context){
    let FB = GraphLang.Utils.FlatBuffers;
    let dt = FB.normalizeDatatype(datatype);
    if (!context.errors) context.errors = [];
    let depth = context.depth || 0;
    if (depth > 16){
        context.errors.push(`datatype "${dt}" is nested too deep`);
        return {kind: "unknown", cppType: dt};
    }

    if (Object.hasOwn(FB.SCALAR_TYPES, dt)){
        return Object.assign({kind: "scalar", cppType: dt}, FB.SCALAR_TYPES[dt]);
    }
    if (FB.STRING_TYPES.indexOf(dt) > -1){
        return {kind: "string", cppType: dt};
    }

    let vectorMatch = dt.match(/^(?:std::)?vector<(.+)>$/);
    if (vectorMatch){
        let element = FB.buildTypeDescriptor(vectorMatch[1], Object.assign({}, context, {wire: null, depth: depth + 1}));
        return {kind: "vector", cppType: dt, element: element};
    }

    let complexMatch = dt.match(/^(?:std::)?complex<(float|double)>$/);
    if (complexMatch){
        return {kind: "complex", cppType: dt, partType: complexMatch[1]};
    }

    let hintCluster = (context.clusterHint && context.clusterHint.getDatatype && context.clusterHint.getDatatype() === dt) ? context.clusterHint : null;
    if (hintCluster || dt.toLowerCase().search("clusterdatatype") > -1 || (context.canvas && FB.findClusterByDatatype(dt, context.canvas, context.wire))){
        let clusterObj = hintCluster ? hintCluster : FB.findClusterByDatatype(dt, context.canvas, context.wire);
        if (clusterObj === null){
            context.errors.push(`cluster definition for datatype "${dt}" not found on canvas`);
            return {kind: "unknown", cppType: dt};
        }

        if (typeof clusterObj.addItemsIndexes === "function") clusterObj.addItemsIndexes();      //same item order as C++ struct (ClusterDatatypeNode2 typedef)
        let itemsInfo = clusterObj.getItemNamesDatatypesIndexes();
        let items = [];
        for (let itemLabel in itemsInfo){
            items.push({label: itemLabel, index: parseInt(itemsInfo[itemLabel].index), datatype: itemsInfo[itemLabel].datatype});
        }
        items.sort((a, b) => a.index - b.index);

        let fields = [];
        let usedNames = [];
        for (let item of items){
            let fieldName = FB.toFieldName(item.label);
            while (usedNames.indexOf(fieldName) > -1) fieldName += "_";
            usedNames.push(fieldName);

            let itemContext = Object.assign({}, context, {wire: null, depth: depth + 1, clusterHint: null});
            let itemFigure = clusterObj.getItemByLabel ? clusterObj.getItemByLabel(item.label) : null;
            //struct/class member name and datatype as ClusterDatatypeNode2 generates them (member = item label, array item = std::vector<T>)
            let memberName = (itemFigure && typeof clusterObj.getItemMemberName === "function") ? clusterObj.getItemMemberName(itemFigure) : item.label;
            if (itemFigure && itemFigure.NAME.toLowerCase().search("clusterdatatype") > -1){
                itemContext.clusterHint = itemFigure;
            }

            let itemDescriptor = FB.buildTypeDescriptor(item.datatype, itemContext);
            fields.push({
                label: item.label,
                member: memberName,
                fbName: fieldName,
                pyName: FB.toPythonFieldName(fieldName),
                type: itemDescriptor
            });
        }

        let clusterLabel = clusterObj.getNodeLabelText ? clusterObj.getNodeLabelText() : (clusterObj.getName ? clusterObj.getName() : "Cluster");
        return {kind: "cluster", cppType: dt, label: clusterLabel, fields: fields};
    }

    context.errors.push(`datatype "${dt === "" ? "(empty)" : dt}" is not supported by FlatBuffers nodes`);
    return {kind: "unknown", cppType: dt};
}

/**
 *  @method getDefaultSchemaName
 *  @memberOf GraphLang.Utils.FlatBuffers
 *  @param {Object} descriptor
 *  @returns {string} schema name derived from datatype (cluster label, or Value_<type> / Vector_<type>)
 */
GraphLang.Utils.FlatBuffers.getDefaultSchemaName = function(descriptor){
    let FB = GraphLang.Utils.FlatBuffers;
    let shortName = (d) => {
        if (d.kind === "cluster") return FB.toTypeName(d.label);
        if (d.kind === "vector") return "Vector_" + shortName(d.element);
        if (d.kind === "complex") return "Complex_" + d.partType;
        if (d.kind === "string") return "String";
        return FB.toTypeName(String(d.cppType).replace(/\s+/g, "_"));
    };
    if (descriptor.kind === "cluster") return shortName(descriptor);
    return "Value_" + shortName(descriptor);
}

/*****************************************************************************************************************************************
 *  Descriptor -> FlatBuffers schema (.fbs) + table list used by code generators
 *****************************************************************************************************************************************/

/**
 *  @method buildSchema
 *  @memberOf GraphLang.Utils.FlatBuffers
 *  @param {Object} descriptor - result of buildTypeDescriptor()
 *  @param {string} schemaName - schema name, also root table name and namespace suffix
 *  @returns {Object} {schemaName, namespace, cppNamespace, rootTable, tables: [{name, kind, glType, fields, descriptor}], fbs, errors}
 *      table.kind: "cluster" (fields from cluster items), "wrapper" (root table for non cluster value, field "value"),
 *                  "row" (vector inside vector, field "items"), "complex" (fields re, im)
 */
GraphLang.Utils.FlatBuffers.buildSchema = function(descriptor, schemaName){
    let FB = GraphLang.Utils.FlatBuffers;
    schemaName = FB.toTypeName(schemaName);

    let result = {
        schemaName: schemaName,
        namespace: FB.NAMESPACE + "." + schemaName,
        cppNamespace: FB.NAMESPACE + "::" + schemaName,
        rootTable: schemaName,
        tables: [],
        fbs: "",
        errors: []
    };

    let usedTableNames = [];
    let clusterTables = {};     //cluster cppType -> table name, one table for each cluster datatype
    let complexTables = {};
    let uniqueTableName = (name) => {
        let tableName = FB.toTypeName(name);
        let k = 2;
        let candidate = tableName;
        while (usedTableNames.indexOf(candidate) > -1) candidate = tableName + "_" + (k++);
        usedTableNames.push(candidate);
        return candidate;
    };
    usedTableNames.push(schemaName);

    /*
     *  returns FlatBuffers type string for descriptor, creates tables for clusters/rows/complex numbers when needed,
     *  also stores table name into descriptor (descriptor.tableName)
     */
    let fbTypeOf = (d, rowNameHint) => {
        if (d.kind === "scalar") return d.fb;
        if (d.kind === "string") return "string";
        if (d.kind === "complex"){
            if (!complexTables[d.partType]){
                complexTables[d.partType] = uniqueTableName("Complex_" + d.partType);
                result.tables.push({name: complexTables[d.partType], kind: "complex", glType: d.cppType, descriptor: d, fields: [
                    {label: "re", member: "re", fbName: "re", pyName: "re", type: {kind: "scalar", cppType: d.partType, fb: d.partType, cpp: d.partType, py: "float", pyDefault: "0.0"}},
                    {label: "im", member: "im", fbName: "im", pyName: "im", type: {kind: "scalar", cppType: d.partType, fb: d.partType, cpp: d.partType, py: "float", pyDefault: "0.0"}}
                ]});
            }
            d.tableName = complexTables[d.partType];
            return d.tableName;
        }
        if (d.kind === "cluster"){
            if (!clusterTables[d.cppType]){
                let isRoot = (d === descriptor);
                clusterTables[d.cppType] = isRoot ? schemaName : uniqueTableName(d.label);
                let table = {name: clusterTables[d.cppType], kind: "cluster", glType: d.cppType, descriptor: d, fields: d.fields};
                result.tables.push(table);
                table.fbFields = d.fields.map(f => ({fbName: f.fbName, fbType: fbTypeOf(f.type, table.name + "_" + f.fbName)}));
            }
            d.tableName = clusterTables[d.cppType];
            return d.tableName;
        }
        if (d.kind === "vector"){
            if (d.element.kind === "vector"){
                //vector of vectors is not allowed in FlatBuffers, inner vector is wrapped into table with field items
                if (!d.element.tableName){
                    let rowTable = {name: uniqueTableName((rowNameHint || "Array") + "_Row"), kind: "row", glType: d.element.cppType, descriptor: d.element,
                        fields: [{label: "items", member: "items", fbName: "items", pyName: "items", type: d.element}]};
                    d.element.tableName = rowTable.name;
                    result.tables.push(rowTable);
                    rowTable.fbFields = [{fbName: "items", fbType: fbTypeOf(d.element, rowTable.name)}];
                }
                return "[" + d.element.tableName + "]";
            }
            return "[" + fbTypeOf(d.element, rowNameHint) + "]";
        }
        result.errors.push(`unsupported datatype "${d.cppType}"`);
        return "int";
    };

    if (descriptor.kind === "cluster"){
        fbTypeOf(descriptor, schemaName);
    }else{
        let wrapperTable = {name: schemaName, kind: "wrapper", glType: descriptor.cppType, descriptor: descriptor,
            fields: [{label: "value", member: "value", fbName: "value", pyName: "value", type: descriptor}]};
        result.tables.push(wrapperTable);
        wrapperTable.fbFields = [{fbName: "value", fbType: fbTypeOf(descriptor, schemaName + "_value")}];
    }

    //complex tables have fbFields fixed
    for (let table of result.tables){
        if (table.kind === "complex") table.fbFields = table.fields.map(f => ({fbName: f.fbName, fbType: f.type.fb}));
    }

    let fbs = "";
    fbs += "// FlatBuffers schema generated by GraphLang (GraphLang.FlatBuffers nodes)\n";
    fbs += `namespace ${result.namespace};\n\n`;
    for (let table of result.tables){
        fbs += `table ${table.name} {\n`;
        for (let field of table.fbFields){
            fbs += `  ${field.fbName}:${field.fbType};\n`;
        }
        fbs += "}\n\n";
    }
    fbs += `root_type ${schemaName};\n`;
    result.fbs = fbs;

    return result;
}

/*****************************************************************************************************************************************
 *  C++ helper code (object API)
 *****************************************************************************************************************************************/

/**
 *  @method getCppIncludes
 *  @memberOf GraphLang.Utils.FlatBuffers
 *  @param {Object} schema
 *  @returns {string[]}
 */
GraphLang.Utils.FlatBuffers.getCppIncludes = function(schema){
    return ["#include <string>", "#include <vector>", "#include <memory>", "#include <complex>", "#include \"flatbuffers/flatbuffers.h\"", `#include "${schema.schemaName}_generated.h"`];
}

/**
 *  @method getCppHelperCode
 *  @memberOf GraphLang.Utils.FlatBuffers
 *  @param {Object} schema - result of buildSchema()
 *  @returns {string} C++ functions glfb_<schema>_pack_<table>() / glfb_<schema>_unpack_<table>() copying GraphLang values <-> flatc native objects
 */
GraphLang.Utils.FlatBuffers.getCppHelperCode = function(schema){
    let ns = schema.cppNamespace;
    let prefix = `glfb_${schema.schemaName}_`;
    let code = `// FlatBuffers helpers for schema ${schema.schemaName} (${schema.schemaName}.fbs)\n`;

    //forward declarations, tables can reference each other in any order
    for (let table of schema.tables){
        code += `static void ${prefix}pack_${table.name}(const ${table.glType} &in, ${ns}::${table.name}T &out);\n`;
        code += `static void ${prefix}unpack_${table.name}(const ${ns}::${table.name}T &in, ${table.glType} &out);\n`;
    }
    code += "\n";

    let packStatement = (d, src, dst, indent, depth) => {
        if (d.kind === "scalar") return `${indent}${dst} = static_cast<${d.cpp}>(${src});\n`;
        if (d.kind === "string") return `${indent}${dst} = ${src};\n`;
        if (d.tableName && d.kind !== "vector") {
            return `${indent}${dst} = std::make_unique<${ns}::${d.tableName}T>();\n${indent}${prefix}pack_${d.tableName}(${src}, *${dst});\n`;
        }
        if (d.kind === "vector"){
            let e = d.element;
            if (e.kind === "scalar" || e.kind === "string") return `${indent}${dst}.assign(${src}.begin(), ${src}.end());\n`;
            let item = `glfbItem${depth}`;
            let s = `${indent}${dst}.clear();\n`;
            s += `${indent}for (const auto &${item} : ${src}){\n`;
            s += `${indent}    auto glfbTable${depth} = std::make_unique<${ns}::${e.tableName}T>();\n`;
            s += `${indent}    ${prefix}pack_${e.tableName}(${item}, *glfbTable${depth});\n`;
            s += `${indent}    ${dst}.push_back(std::move(glfbTable${depth}));\n`;
            s += `${indent}}\n`;
            return s;
        }
        return `${indent}// ERROR: unsupported datatype ${d.cppType}\n`;
    };

    let unpackStatement = (d, src, dst, indent, depth) => {
        if (d.kind === "scalar" || d.kind === "string") return `${indent}${dst} = ${src};\n`;
        if (d.tableName && d.kind !== "vector") return `${indent}if (${src}) ${prefix}unpack_${d.tableName}(*${src}, ${dst});\n`;
        if (d.kind === "vector"){
            let e = d.element;
            if (e.kind === "scalar" || e.kind === "string") return `${indent}${dst}.assign(${src}.begin(), ${src}.end());\n`;
            let item = `glfbItem${depth}`;
            let s = `${indent}${dst}.clear();\n`;
            s += `${indent}for (const auto &${item} : ${src}){\n`;
            s += `${indent}    ${e.cppType} glfbValue${depth}{};\n`;
            s += `${indent}    if (${item}) ${prefix}unpack_${e.tableName}(*${item}, glfbValue${depth});\n`;
            s += `${indent}    ${dst}.push_back(glfbValue${depth});\n`;
            s += `${indent}}\n`;
            return s;
        }
        return `${indent}// ERROR: unsupported datatype ${d.cppType}\n`;
    };

    for (let table of schema.tables){
        //pack: GraphLang -> FlatBuffers native object
        code += `static void ${prefix}pack_${table.name}(const ${table.glType} &in, ${ns}::${table.name}T &out){\n`;
        if (table.kind === "complex"){
            code += `    out.re = in.real();\n    out.im = in.imag();\n`;
        }else{
            for (let field of table.fields){
                let src = (table.kind === "cluster") ? `in.${field.member}` : "in";
                code += packStatement(field.type, src, `out.${field.fbName}`, "    ", 0);
            }
        }
        code += "}\n";

        //unpack: FlatBuffers native object -> GraphLang
        code += `static void ${prefix}unpack_${table.name}(const ${ns}::${table.name}T &in, ${table.glType} &out){\n`;
        if (table.kind === "complex"){
            code += `    out = ${table.glType}(in.re, in.im);\n`;
        }else{
            for (let field of table.fields){
                let dst = (table.kind === "cluster") ? `out.${field.member}` : "out";
                code += unpackStatement(field.type, `in.${field.fbName}`, dst, "    ", 0);
            }
        }
        code += "}\n\n";
    }
    return code;
}

/*****************************************************************************************************************************************
 *  Python helper code (object API)
 *****************************************************************************************************************************************/

/**
 *  @method getPythonModuleAlias
 *  @memberOf GraphLang.Utils.FlatBuffers
 *  @param {Object} schema
 *  @returns {string} alias of imported module generated by flatc (<schema>_generated.py)
 */
GraphLang.Utils.FlatBuffers.getPythonModuleAlias = function(schema){
    return `fb_${schema.schemaName}`;
}

/**
 *  @method getPythonImports
 *  @memberOf GraphLang.Utils.FlatBuffers
 *  @param {Object} schema
 *  @returns {string[]} import lines, folder of main.py is added to sys.path so generated module is found also when script is run by debugger
 */
GraphLang.Utils.FlatBuffers.getPythonImports = function(schema){
    return [
        "import sys",
        "import os",
        "import flatbuffers",
        "sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) if '__file__' in globals() else os.getcwd())  # flatc generated modules are next to main.py",
        `import ${schema.schemaName}_generated as ${GraphLang.Utils.FlatBuffers.getPythonModuleAlias(schema)}`
    ];
}

/**
 *  @method getPythonDefaultValue
 *  @memberOf GraphLang.Utils.FlatBuffers
 *  @param {Object} d - type descriptor
 *  @returns {string} python expression with default value of GraphLang datatype
 */
GraphLang.Utils.FlatBuffers.getPythonDefaultValue = function(d){
    if (d.kind === "scalar") return d.pyDefault;
    if (d.kind === "string") return '""';
    if (d.kind === "vector") return "[]";
    if (d.kind === "complex") return "complex(0, 0)";
    if (d.kind === "cluster") return `${d.cppType}()`;
    return "None";
}

/**
 *  @method getPythonHelperCode
 *  @memberOf GraphLang.Utils.FlatBuffers
 *  @param {Object} schema - result of buildSchema()
 *  @returns {string} python functions glfb_<schema>_pack_<table>(src) -> <table>T and glfb_<schema>_unpack_<table>(obj) -> GraphLang value
 */
GraphLang.Utils.FlatBuffers.getPythonHelperCode = function(schema){
    let FB = GraphLang.Utils.FlatBuffers;
    let mod = FB.getPythonModuleAlias(schema);
    let prefix = `glfb_${schema.schemaName}_`;

    let packExpr = (d, x, depth) => {
        if (d.kind === "scalar") return `${d.py}(${x})`;
        if (d.kind === "string") return `str(${x})`;
        if (d.kind === "vector"){
            let item = `glfbItem${depth}`;
            //vector inside vector is stored in row table (<name>_Row with field items)
            let itemExpr = (d.element.kind === "vector") ? `${prefix}pack_${d.element.tableName}(${item})` : packExpr(d.element, item, depth + 1);
            return `[${itemExpr} for ${item} in (${x} if ${x} is not None else [])]`;
        }
        if (d.tableName) return `${prefix}pack_${d.tableName}(${x})`;
        return "None";
    };

    let unpackExpr = (d, x, depth) => {
        if (d.kind === "scalar") return `${d.py}(${x})`;
        if (d.kind === "string") return `glfb_str(${x})`;
        if (d.kind === "vector"){
            let item = `glfbItem${depth}`;
            let itemExpr = (d.element.kind === "vector") ? `${prefix}unpack_${d.element.tableName}(${item})` : unpackExpr(d.element, item, depth + 1);
            return `[${itemExpr} for ${item} in (${x} if ${x} is not None else [])]`;
        }
        if (d.tableName) return `${prefix}unpack_${d.tableName}(${x})`;
        return "None";
    };

    let code = "";
    code += "def glfb_str(value):\n";
    code += "    if value is None:\n        return \"\"\n";
    code += "    if isinstance(value, (bytes, bytearray)):\n        return value.decode(\"utf-8\", \"surrogateescape\")\n";
    code += "    return str(value)\n\n";
    code += "def glfb_bytes(value):\n";
    code += "    if isinstance(value, str):\n        return value.encode(\"utf-8\", \"surrogateescape\")\n";
    code += "    return bytes(value) if value is not None else b\"\"\n\n";

    code += `# FlatBuffers helpers for schema ${schema.schemaName} (${schema.schemaName}.fbs)\n`;
    for (let table of schema.tables){
        code += `def ${prefix}pack_${table.name}(src):\n`;
        code += `    dst = ${mod}.${table.name}T()\n`;
        if (table.kind === "complex"){
            code += `    dst.re = float(complex(src).real)\n    dst.im = float(complex(src).imag)\n`;
        }else{
            for (let field of table.fields){
                let src = (table.kind === "cluster") ? `src.${field.member}` : "src";
                code += `    dst.${field.pyName} = ${packExpr(field.type, src, 0)}\n`;
            }
        }
        code += `    return dst\n\n`;

        code += `def ${prefix}unpack_${table.name}(src):\n`;
        let d = table.descriptor;
        if (table.kind === "complex"){
            code += `    if src is None:\n        return complex(0, 0)\n`;
            code += `    return complex(src.re, src.im)\n\n`;
        }else if (table.kind === "cluster"){
            code += `    dst = ${table.glType}()\n`;
            code += `    if src is None:\n        return dst\n`;
            for (let field of table.fields){
                code += `    dst.${field.member} = ${unpackExpr(field.type, `src.${field.pyName}`, 0)}\n`;
            }
            code += `    return dst\n\n`;
        }else{
            let field = table.fields[0];
            code += `    if src is None:\n        return ${FB.getPythonDefaultValue(field.type)}\n`;
            code += `    return ${unpackExpr(field.type, `src.${field.pyName}`, 0)}\n\n`;
        }
    }
    return code;
}
