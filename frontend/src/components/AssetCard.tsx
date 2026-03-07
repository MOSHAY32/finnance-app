type AssetCardProps = {
  total: number
}

export const AssetCard: React.FC<AssetCardProps> = ({ total }) => {
  return (
    <div className="assets-card-wrapper">
      <div className="asset-card">
        <div className="asset-card-chip" />
        <div className="asset-card-header">
          <span className="asset-card-label">Your total assets are</span>
          <span className="asset-card-value">
            ₪ {(total ?? 0).toLocaleString('he-IL')}
          </span>
        </div>
      </div>
    </div>
  )
}