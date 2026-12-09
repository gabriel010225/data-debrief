DD.add({
post:{id:"7536331495003557888",date:"2026-12-09",olang:"en",text:`Table or View for a Semantic Layer? It Depends.
When building a semantic layer in Looker, the question often comes up:
Should we use database tables or views as the source?
There is no universal answer, but one principle works well:
👉 Use the object that best represents the business grain and is most likely to remain stable over time.
A view is usually a good choice when it already provides:
- standardized field names,
- business-ready transformations,
- curated joins,
- or an officially maintained consumption layer.
However, using a view is not automatically better.
If a view is simply:
SELECT *
FROM source_table
WHERE some_flag = 'Y'
then it may add an additional dependency without bringing real semantic value.
In those cases, working directly from the underlying table can provide:
better visibility of the original data model,
clearer understanding of cardinality and granularity,
easier troubleshooting when metrics do not reconcile.
This becomes especially important in Looker, where semantic modeling relies heavily on correctly defining relationships and avoiding fanouts.
My rule of thumb:
✅ Business or curated view → Use the view.
✅ Thin technical view with minimal filtering → Consider using the table.
The goal is not to choose "view" or "table" by default.
The goal is to start from the data structure that offers the clearest and most stable foundation for the semantic layer.

#Looker #SemanticLayer #DataModeling #AnalyticsEngineering #BigQuery #DataWarehouse #BusinessIntelligence`},
concepts:{
  srcobj:{en:"Choice of source object",zh:"数据源对象的选择",fr:"Choix de l'objet source"}
},
figl:{tablevsview:{
  en:["Illustrative · which object should the semantic layer start from?","Curated / business view","standard names, business logic, curated joins","Use the view","Thin technical view","SELECT * … WHERE some_flag = 'Y'","Consider the table","Why: clearer grain and cardinality, easier to troubleshoot, fewer fanouts"],
  zh:["示意 · 语义层应该从哪个对象出发？","业务 / 精心维护的视图","统一命名、业务逻辑、预设关联","使用视图","薄薄的技术视图","SELECT * … WHERE some_flag = 'Y'","考虑直接用表","原因：粒度和基数更清楚，排查更容易，更少出现扇出"],
  fr:["Illustratif · de quel objet la couche sémantique doit-elle partir ?","Vue métier / maintenue","noms standard, logique métier, jointures soignées","Utiliser la vue","Vue technique fine","SELECT * … WHERE some_flag = 'Y'","Envisager la table","Pourquoi : grain et cardinalité plus clairs, dépannage facilité, moins de fanouts"]}},
fig:{tablevsview:L=>{
  let b=T(0,14,L[0],"f-s");
  const w=300,h=56,y1=34,y2=104;
  b+=R(0,y1,w,h,"f-soft")+T(w/2,y1+22,L[1],"f-t","middle")+T(w/2,y1+40,L[2],"f-s-sm","middle");
  b+=Ln(w+2,y1+h/2,w+50,y1+h/2)+R(w+52,y1+12,170,32,"f-accsoft")+T(w+137,y1+33,L[3],"f-t","middle");
  b+=R(0,y2,w,h,"f-warn")+T(w/2,y2+22,L[4],"f-t","middle")+T(w/2,y2+40,L[5],"f-mono-ink","middle");
  b+=Ln(w+2,y2+h/2,w+50,y2+h/2)+R(w+52,y2+12,170,32,"f-accsoft")+T(w+137,y2+33,L[6],"f-t","middle");
  b+=T(0,190,L[7],"f-s-sm");
  return svgWrap(640,204,b);}},
note:{domain:"semantic",also:["modeling"],fig:"tablevsview",stack:["Looker","BigQuery","SQL"],concepts:["srcobj","grain","fanout"],
en:{title:"Table or view for a semantic layer? It depends",
 tldr:"There is no universal answer between tables and views as the source of a Looker semantic layer. Start from the object that best represents the business grain and is most likely to stay stable: a curated view if it adds real value, the table if the view is only a thin filter.",
 context:"When building a semantic layer in Looker, the question often comes up: should the source be database tables or views?",
 problem:"Using a view is not automatically better. If a view is just a SELECT * with a simple flag filter, it adds a dependency without bringing real semantic value, and it can hide the original data model.",
 approach:["Use the view when it already provides standardized field names, business-ready transformations, curated joins, or when it is an officially maintained consumption layer.","Consider the table when the view is a thin technical layer with minimal filtering.","Working from the table gives better visibility of the original data model and a clearer view of cardinality and granularity.","It also makes troubleshooting easier when metrics do not reconcile, which matters in Looker because the model relies on correct relationships and on avoiding fanouts."],
 principles:[["Start from the business grain","Choose the object that best represents the business grain and is most likely to remain stable over time."],["No default choice","The goal is not to pick view or table by default, but the structure that gives the clearest and most stable foundation."],["A view must earn its place","A thin technical view adds a dependency; a curated one adds meaning."]]},
zh:{title:"语义层该用表还是视图？看情况",
 tldr:"在 Looker 语义层里，用表还是用视图做数据源，没有放之四海而皆准的答案。应从最能代表业务粒度、并且最可能保持稳定的对象出发：视图有真实价值就用视图，只是一层薄薄的过滤就考虑直接用表。",
 context:"在 Looker 里搭建语义层时，经常会遇到这个问题：数据源应该用数据库的表，还是视图？",
 problem:"用视图并不天然更好。如果视图只是 SELECT * 加一个简单的标志位过滤，它只会多出一层依赖，却没有带来真正的语义价值，还可能遮住原始的数据模型。",
 approach:["当视图已经提供了统一的字段命名、可直接用于业务的转换、精心设计的关联，或者它本身就是官方维护的消费层时，使用视图。","当视图只是一层过滤很少的技术性视图时，考虑直接使用表。","直接从表出发，能更清楚地看到原始数据模型，也更容易理解基数和粒度。","当指标对不上时，排查也更容易。这在 Looker 里尤其重要，因为语义建模高度依赖正确定义关系并避免扇出。"],
 principles:[["从业务粒度出发","选择最能代表业务粒度、并且最可能长期保持稳定的对象。"],["没有默认答案","目标不是默认选视图或表，而是选出最清晰、最稳定的基础结构。"],["视图要配得上它的位置","薄薄的技术视图只会增加依赖，精心维护的视图才增加含义。"]]},
fr:{title:"Table ou vue pour une couche sémantique ? Ça dépend",
 tldr:"Il n'y a pas de réponse universelle entre tables et vues comme source d'une couche sémantique Looker. Il faut partir de l'objet qui représente le mieux le grain métier et qui a le plus de chances de rester stable : une vue maîtrisée si elle apporte de la valeur, la table si la vue n'est qu'un simple filtre.",
 context:"En construisant une couche sémantique dans Looker, la question revient souvent : faut-il prendre des tables ou des vues comme source ?",
 problem:"Utiliser une vue n'est pas automatiquement mieux. Si la vue n'est qu'un SELECT * avec un filtre sur un indicateur, elle ajoute une dépendance sans réelle valeur sémantique et peut masquer le modèle de données d'origine.",
 approach:["Utiliser la vue quand elle apporte déjà des noms de champs standardisés, des transformations prêtes pour le métier, des jointures soignées, ou quand c'est une couche de consommation officiellement maintenue.","Envisager la table quand la vue est une couche technique fine, avec très peu de filtrage.","Partir de la table donne une meilleure visibilité du modèle de données d'origine et une compréhension plus claire de la cardinalité et du grain.","Cela facilite aussi le dépannage quand les métriques ne se réconcilient pas, ce qui compte dans Looker, où la modélisation repose sur des relations bien définies et sur l'absence de fanouts."],
 principles:[["Partir du grain métier","Choisir l'objet qui représente le mieux le grain métier et qui restera le plus stable dans le temps."],["Pas de choix par défaut","Le but n'est pas de choisir vue ou table par défaut, mais la structure qui offre la base la plus claire et la plus stable."],["Une vue doit mériter sa place","Une vue technique fine ajoute une dépendance ; une vue maîtrisée ajoute du sens."]]}}
});
