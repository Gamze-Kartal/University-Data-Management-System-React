function OrgPeople({ people, roleTitle, onPersonActiveChange, onPersonDetail }) {
  if (!people?.length) {
    return (
      <div className="org-people-empty">Bu rolde henüz kişi tanımlı değil.</div>
    );
  }

  return (
    <ul className="org-people">
      {people.map((person) => (
        <li key={person.id} className="org-person">
          <div className="org-person-info">
            <strong>{person.name}</strong>
            <span>{person.email}</span>
          </div>
          <span className="badge-role">{roleTitle}</span>
          <label className="switch" title="Aktif / Pasif">
            <input
              type="checkbox"
              checked={person.active}
              onChange={(e) => onPersonActiveChange(person.id, e.target.checked)}
            />
            <span className="slider" />
          </label>
          <button
            type="button"
            className="btn-action-small btn-detail"
            onClick={() => onPersonDetail(person.id)}
          >
            <i className="fa-solid fa-sliders" /> Detay
          </button>
        </li>
      ))}
    </ul>
  );
}

function OrgNode({
  node,
  depth,
  isLast,
  expandedNodes,
  onToggleNode,
  onPersonActiveChange,
  onPersonDetail,
}) {
  const hasChildren = Boolean(node.children?.length);
  const hasPeople = Boolean(node.people?.length);
  const expandable = hasChildren || hasPeople;
  const isOpen = expandedNodes.has(node.id);

  return (
    <div className={`org-node${isLast ? ' is-last' : ''}`} data-depth={depth}>
      <div
        className={`org-row${isOpen ? ' is-open' : ''}${expandable ? ' is-expandable' : ''}`}
      >
        <button
          type="button"
          className="org-toggle"
          aria-expanded={isOpen}
          disabled={!expandable}
          onClick={() => expandable && onToggleNode(node.id)}
        >
          {expandable ? (
            <i className={`fa-solid fa-chevron-${isOpen ? 'down' : 'right'}`} />
          ) : (
            <i className="fa-solid fa-circle org-leaf-dot" />
          )}
        </button>
        <button
          type="button"
          className="org-label"
          onClick={() => expandable && onToggleNode(node.id)}
        >
          {node.title}
          {hasPeople ? <span className="org-count">{node.people.length}</span> : null}
        </button>
      </div>

      {expandable ? (
        <div className={`org-children${isOpen ? ' is-open' : ''}`}>
          {hasPeople ? (
            <OrgPeople
              people={node.people}
              roleTitle={node.title}
              onPersonActiveChange={onPersonActiveChange}
              onPersonDetail={onPersonDetail}
            />
          ) : null}
          {hasChildren
            ? node.children.map((child, index) => (
                <OrgNode
                  key={child.id}
                  node={child}
                  depth={depth + 1}
                  isLast={index === node.children.length - 1}
                  expandedNodes={expandedNodes}
                  onToggleNode={onToggleNode}
                  onPersonActiveChange={onPersonActiveChange}
                  onPersonDetail={onPersonDetail}
                />
              ))
            : null}
        </div>
      ) : null}
    </div>
  );
}

function OrgTree({
  treeData,
  expandedNodes,
  onToggleNode,
  onPersonActiveChange,
  onPersonDetail,
}) {
  return (
    <div className="org-tree-wrap">
      <div className="org-tree" aria-label="Organizasyon hiyerarşisi">
        <OrgNode
          node={treeData}
          depth={0}
          isLast
          expandedNodes={expandedNodes}
          onToggleNode={onToggleNode}
          onPersonActiveChange={onPersonActiveChange}
          onPersonDetail={onPersonDetail}
        />
      </div>
    </div>
  );
}

export default OrgTree;
